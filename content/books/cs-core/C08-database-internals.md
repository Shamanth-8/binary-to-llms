# CS Core C8: How databases work inside

**For:** anyone who can write SQL and now wants to know what the database does with it, so queries stop being magic and slow queries stop being a mystery · **Before this:** [Lesson 11](../main-path/11-data-databases-and-sql.md) · **Time to read:** about 45 minutes, plus 2 to 3 hours for the build-alongs

## What you'll learn

- How a database lays data out on disk in pages, and row stores vs column stores
- B-trees and B+ trees, and why almost every index is one
- LSM trees, the write-optimised alternative
- Indexes, query plans and `EXPLAIN` in SQLite, and the basics of query optimisation
- Transactions, ACID, isolation levels and the anomalies they prevent
- Locking vs MVCC, write-ahead logging and crash recovery
- Replication, sharding, OLTP vs OLAP, and the NoSQL families
- Build along: a crash-safe key-value store with compaction, a mini B-tree, a toy LSM tree and a toy MVCC store

All code is in [code/cs-core/C08-db-internals/](../../../code/cs-core/C08-db-internals/README.md).

---

## 1. A database is a program that fights the disk

A database is ordinary software (SQLite is a C library). Its job is to keep data **safe** (nothing lost in a crash), **correct** under many users, and **fast**. The enemy is storage speed:

| Operation | Rough time |
|---|---|
| Read from RAM | about 100 nanoseconds |
| Random read from an NVMe SSD | tens of microseconds |
| Random read from a spinning hard disk | about 10 milliseconds |

Disks are also far faster at **sequential** access (reading neighbouring bytes) than random access, and they read whole **blocks**, never single bytes. Nearly every design in this lesson either reduces random reads or turns random writes into sequential ones.

## 2. Storage: pages, heaps and the buffer pool

Databases split files into fixed-size **pages**: 4096 bytes by default in SQLite, 8 KB in PostgreSQL, 16 KB in MySQL's InnoDB. A page is the unit of reading, writing and caching.

A common layout is the **slotted page**: a header, an array of slots pointing to rows, and the rows packed from the end of the page backwards. Free space sits in the middle, so rows can be variable length and can move inside the page without changing their slot number.

```
+--------+------+------+------+------------- free -------------+-------+-------+-------+
| header | slot1| slot2| slot3|  -->                       <--  | row 3 | row 2 | row 1 |
+--------+------+------+------+---------------------------------+-------+-------+-------+
```

A table stored as unordered pages is a **heap file**. A row is found by its page number and slot, a **row id**. The **buffer pool** is the database's own cache of pages in RAM. When it is full, a policy such as LRU (least recently used) evicts a page, writing it back first if it is **dirty** (changed in memory).

## 3. Row stores vs column stores

Take an `orders` table with columns `order_id, customer_id, city, amount`.

| | Row store | Column store |
|---|---|---|
| On disk | Whole rows together: `(1, 42, Pune, 900) (2, 7, Delhi, 250) ...` | Each column together: `1 2 3 ...`, `42 7 ...`, `Pune Delhi ...` |
| Great at | Fetching or updating whole rows: "show order 1042" | Scanning a few columns of many rows: "average amount per city" |
| Examples | PostgreSQL, MySQL, SQLite, Oracle | DuckDB, ClickHouse, Snowflake, BigQuery, Parquet files |

Column stores read only the columns a query needs and **compress** brilliantly, because a column holds similar values (city names repeat, so store each once plus small codes). They also process values in batches (**vectorised execution**), which suits modern CPUs. The price: inserting one row touches every column file. Hence section 14: OLTP uses row stores, analytics uses column stores.

## 4. B-trees and B+ trees

### 4.1 Why not a hash table or a binary tree?

A hash table finds one key fast but cannot answer `WHERE amount BETWEEN 1000 AND 2000` or `ORDER BY`. A binary search tree is ordered, but each node holds one key, so a billion keys means about 30 levels, each possibly a random disk read. Rudolf Bayer and Edward McCreight's fix (1970, at Boeing) was the **B-tree**: make each node a whole page holding hundreds of sorted keys.

### 4.2 The rules

With minimum degree t, every node except the root holds between t − 1 and 2t − 1 sorted keys; a node with k keys has k + 1 children, and child i holds keys between keys i − 1 and i. **All leaves sit at the same depth**, so the tree is always balanced.

**Search:** binary search inside the node, follow the right child, repeat. **Insert:** walk down to a leaf and insert. If a node on the way is full, **split** it: the middle key moves up into the parent and the rest become two half-full nodes. If the root splits, the tree grows one level **at the top**, which keeps all leaves level.

```python
# from btree.py: split a full child of parent (t = minimum degree)
def _split_child(self, parent, i):
    t = self.t
    full = parent.children[i]
    right = Node(leaf=full.leaf)
    mid_key, mid_val = full.keys[t - 1], full.values[t - 1]
    right.keys, full.keys = full.keys[t:], full.keys[:t - 1]
    right.values, full.values = full.values[t:], full.values[:t - 1]
    if not full.leaf:
        right.children, full.children = full.children[t:], full.children[:t]
    parent.keys.insert(i, mid_key)              # middle key moves up
    parent.values.insert(i, mid_val)
    parent.children.insert(i + 1, right)
```

Height grows with log base (fanout) of n. With about 100 keys per node, 100,000 keys need 3 levels, and a billion need about 5. Running `btree.py` with t = 50 on 100,000 random keys prints `height: 3` and `nodes read to find one key: 3`. Real databases keep the top levels in the buffer pool, so a lookup often costs one or two disk reads. The tests insert thousands of random keys for t = 2, 3 and 8, check every B-tree rule after each run, and compare searches and range scans with a Python dict.

### 4.3 B+ trees

Real databases (InnoDB, PostgreSQL, SQLite's tables) and file systems such as NTFS and XFS use the **B+ tree** variant:

- Values (or row pointers) live **only in the leaves**; inner nodes hold only keys for routing, so they fit more keys and the tree is shallower.
- Leaves are **linked** left to right, so a range scan finds the first key and then walks sideways.

Our mini tree is a plain B-tree to stay short; turning it into a B+ tree is exercise 2.

**Clustered vs secondary indexes.** In InnoDB and SQLite tables, the table itself is a B+ tree ordered by primary key, with rows in the leaves: a **clustered index**. Any other index is a **secondary index** whose leaves store the primary key, so a lookup goes secondary index → primary key → row.

## 5. LSM trees: built for writes

B-trees update pages in place, so each small write can mean a random page write. Write-heavy systems (Cassandra, RocksDB, LevelDB, HBase, ScyllaDB) use the **log-structured merge tree** (LSM tree, O'Neil and colleagues, 1996):

1. Writes go to the **write-ahead log** (for safety) and an in-memory sorted table, the **memtable**.
2. When the memtable fills, it is written out in one sequential pass as an immutable sorted file, an **SSTable** (sorted string table).
3. Reads check the memtable, then SSTables **from newest to oldest**. A **Bloom filter** per SSTable (a small bit array that answers "definitely not here" or "maybe here") skips most files.
4. **Compaction** merges SSTables in the background, keeping only the newest version of each key and dropping deleted keys, which are marked by **tombstones**.

```python
# from lsm.py
def get(self, key):
    if key in self.memtable:
        v = self.memtable[key]
        return None if v is TOMB else v
    for keys, vals in reversed(self.runs):          # newest run first
        i = bisect.bisect_left(keys, key)            # binary search inside a sorted run
        if i < len(keys) and keys[i] == key:
            return None if vals[i] is TOMB else vals[i]
    return None
```

| | B-tree | LSM tree |
|---|---|---|
| Writes | Random in-place page writes | Sequential appends, very fast |
| Reads | One root-to-leaf path | May check several files (Bloom filters help) |
| Hidden cost | Page splits, fragmentation | Compaction rewrites data many times (**write amplification**) |
| Typical use | General OLTP databases | Write-heavy, time series, logs |

## 6. Indexes and query plans

An **index** is a separate B+ tree (usually) mapping column values to rows. It makes reads on that column fast and every write slightly slower, because the index must be updated too. `EXPLAIN QUERY PLAN` asks SQLite how it will run a query. `explain_demo.py` builds 200,000 orders in an in-memory database:

```python
q = "SELECT order_id, amount FROM orders WHERE customer_id = ?"
plan(con, q, (1234,))      # ['SCAN orders']                     4.0 ms per query
con.execute("CREATE INDEX idx_orders_customer ON orders(customer_id)")
plan(con, q, (1234,))      # ['SEARCH orders USING INDEX idx_orders_customer (customer_id=?)']
                           #                                     0.003 ms per query
```

**SCAN** reads every row; **SEARCH** walks the index. The measured run here was over 1000 times faster. More lessons from the same script:

| Query | Plan | Why |
|---|---|---|
| `WHERE order_id = 5` | `SEARCH ... USING INTEGER PRIMARY KEY` | The table is a B+ tree on its key |
| `SELECT customer_id ... WHERE customer_id > 19990` | `USING COVERING INDEX` | The index holds every needed column, so the table is never touched |
| `WHERE customer_id + 0 = 1234` | `SCAN` | An expression on the column hides it from the index |
| Index on `(city, amount)`, `WHERE city = 'Pune' AND amount > 19000` | `SEARCH ... (city=? AND amount>?)` | Composite index used left to right |
| Same index, `WHERE amount > 19000` | `SCAN` | Leftmost column missing, like a phone book sorted by surname searched by first name |

PostgreSQL and MySQL have `EXPLAIN` too; PostgreSQL's `EXPLAIN ANALYZE` actually runs the query and shows real times and row counts per step.

## 7. Query optimisation basics

SQL is declarative, so the database chooses *how*. A query passes through:

1. **Parse** into a tree, check names and types.
2. **Rewrite** into an equivalent but better form, for example pushing filters down so rows are discarded early.
3. **Plan:** enumerate candidate plans (which indexes, join order, join algorithm) and estimate each one's cost.
4. **Execute** the cheapest.

Costs come from **statistics**: row counts, distinct values, histograms of value distributions, gathered by `ANALYZE`. The key estimate is **selectivity**: what fraction of rows pass a filter. An index wins when few rows match; for a filter matching half the table, a full scan is cheaper than jumping around through the index.

Three join algorithms:

| Algorithm | How | Best when |
|---|---|---|
| Nested loop | For each row of A, find matches in B (ideally via an index on B) | A is small, B has an index |
| Hash join | Build a hash table on the smaller input, probe it with the other | Large inputs, equality joins |
| Sort-merge join | Sort both on the join key, walk them together | Inputs already sorted, or range conditions |

Join order matters enormously: joining 10 tables has millions of possible orders, so optimisers use dynamic programming (the approach of IBM's System R in 1979) or heuristics. Out-of-date statistics are a classic cause of a query that suddenly turns slow.

## 8. Transactions and ACID

A **transaction** groups operations into one all-or-nothing unit:

```sql
BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;
```

**ACID** names its four promises:

- **Atomicity:** all of it happens or none of it. A crash between the two updates must not lose ₹500.
- **Consistency:** the data moves from one valid state to another, respecting constraints (keys, `CHECK`, foreign keys).
- **Isolation:** concurrent transactions do not see each other's half-done work; ideally the result equals some one-at-a-time order.
- **Durability:** once `COMMIT` returns, the change survives a crash or power cut.

Atomicity and durability come from logging (section 11); isolation from locking or MVCC (section 10).

## 9. Isolation levels and anomalies

Perfect isolation is expensive, so databases offer weaker levels that allow specific **anomalies**:

| Anomaly | What happens |
|---|---|
| Dirty read | You read another transaction's uncommitted change, which is later rolled back |
| Non-repeatable read | You read a row twice and get different values, because someone committed in between |
| Phantom read | You run the same `WHERE` twice and new rows appear |
| Lost update | Two transactions read 100, add 10 and add 20, both write; one addition vanishes |
| Write skew | Two doctors each check "at least one other doctor is on call", each go off call; now nobody is |

| Level (SQL standard) | Prevents |
|---|---|
| Read uncommitted | Almost nothing |
| Read committed | Dirty reads (PostgreSQL's default) |
| Repeatable read | Also non-repeatable reads (MySQL InnoDB's default) |
| Serializable | Everything: the result equals some serial order |

Real implementations differ from the standard's wording. PostgreSQL's repeatable read is really **snapshot isolation**, which stops lost updates on the same row but allows write skew. Practical rule: know your database's default, and when correctness depends on a check-then-write, use `SERIALIZABLE`, a `SELECT ... FOR UPDATE` lock, or a constraint.

## 10. Locking vs MVCC

**Two-phase locking (2PL):** a transaction takes shared locks to read and exclusive locks to write, and releases nothing until it is done (strict 2PL releases at commit). This gives serializability, but readers block writers and writers block readers, and two transactions waiting on each other's locks form a **deadlock**, which the database breaks by aborting one.

**MVCC (multi-version concurrency control)** keeps **several versions** of each row. Every transaction reads from a **snapshot** taken when it started, so readers never block writers. Two transactions writing the same row conflict: usually the first to commit wins and the other aborts or waits. PostgreSQL, Oracle, InnoDB and SQL Server all offer MVCC. The cost is garbage: old versions must be cleaned up (PostgreSQL's `VACUUM`).

```python
# from mvcc.py (simplified)
def read(self, key):
    if key in self.writes:                          # read your own writes
        return self.writes[key]
    visible = [v for ts, v in self.store.versions.get(key, []) if ts <= self.snapshot]
    return visible[-1] if visible else None

def commit(self):
    for key in self.writes:                         # first committer wins
        if any(ts > self.snapshot for ts, _ in self.store.versions.get(key, [])):
            raise Conflict(f"write-write conflict on {key!r}")
    ...
```

Running `mvcc.py`: a reader that started before a write still sees the old balance (100) while new transactions see 50; then two transactions both try `balance + something`, the first commits and the second is aborted instead of silently losing an update.

## 11. Write-ahead logging and recovery

Writing pages in place is dangerous: a crash halfway leaves a torn page. The **write-ahead logging** rule: *before a changed page reaches disk, a log record describing the change must already be safely on disk.* The log is append-only, so writing it is sequential and fast.

- **Commit** means "the commit record is in the log and `fsync` has returned". `fsync` forces the operating system to push its cached data to the physical device; without it, "written" data may still sit in RAM.
- Pages are written back lazily. A **checkpoint** periodically flushes dirty pages and notes how far the log is applied, so recovery need not start from the beginning of time.
- **Recovery** after a crash: **redo** logged changes of committed transactions that may not have reached the pages, and **undo** changes of transactions that never committed. The standard algorithm is **ARIES** (C. Mohan and colleagues at IBM, 1992).

PostgreSQL calls its log the WAL; SQLite has a rollback journal and an optional WAL mode. Replication often works by shipping the log to other machines.

Our key-value store applies the same ideas in miniature: an append-only log, a CRC32 checksum on every record, `fsync` before returning, and recovery that replays the log and **cuts off a torn final record** whose checksum fails.

## 12. Replication and sharding

**Replication** keeps copies on several machines for safety and read capacity.

- **Leader-follower** (primary-replica): writes go to the leader, which streams its log to followers. **Synchronous** replication waits for a follower before confirming a commit (safer, slower); **asynchronous** does not (faster, but a leader crash can lose the last few commits, and readers of a follower may see stale data, called **replication lag**).
- **Multi-leader:** several nodes accept writes (for example one per region) and must resolve conflicting writes.
- **Leaderless** (Amazon's Dynamo design, Cassandra): write to W of N replicas, read from R; if R + W > N, every read overlaps at least one replica holding the latest write.

**Sharding** (partitioning) splits data across machines when one machine cannot hold it or keep up. **Range sharding** (A to F on shard 1) keeps ranges together but can create hot spots; **hash sharding** spreads load evenly but scatters ranges. CS Core 9 shows consistent hashing, which limits data movement when shards are added. Transactions across shards need coordination such as **two-phase commit** (prepare everywhere, then commit everywhere), which is slow and blocks if the coordinator fails.

## 13. OLTP vs OLAP

| | OLTP (online transaction processing) | OLAP (online analytical processing) |
|---|---|---|
| Work | Many small reads and writes: place order, update stock | Few huge read queries: revenue by month by region |
| Rows touched per query | A handful, via indexes | Millions, via scans |
| Storage | Row store, B+ trees, MVCC | Column store, compression, vectorised execution |
| Examples | PostgreSQL, MySQL, SQLite | DuckDB, ClickHouse, Snowflake, BigQuery |

Companies usually run both: OLTP databases serve the app, and an ETL or change-data-capture pipeline copies data into a **warehouse** or **lakehouse** (Parquet files plus a table format) for analysts and ML (Lesson 11).

## 14. NoSQL families

| Family | Model | Examples | Fits |
|---|---|---|---|
| Key-value | Opaque value per key | Redis, DynamoDB, RocksDB | Caches, sessions, counters |
| Document | JSON-like documents | MongoDB, Couchbase | Nested data read as a whole |
| Wide-column | Rows with flexible columns, partitioned by key, LSM storage | Cassandra, HBase, ScyllaDB | Huge write volumes, time series |
| Graph | Nodes and edges | Neo4j | Relationships: fraud rings, recommendations |
| Search | Inverted index from words to documents | Elasticsearch, OpenSearch | Full-text search, logs |
| Vector | Embeddings with nearest-neighbour indexes | pgvector, Milvus | Semantic search, RAG (Lesson 19) |

"NoSQL" mostly meant giving up joins or strict transactions to scale out easily. The line has blurred: PostgreSQL stores JSON and vectors, MongoDB has multi-document transactions, and **NewSQL** systems such as Google Spanner and CockroachDB offer SQL with distributed transactions.

## 15. How this field got here

| Year | Milestone |
|---|---|
| 1970 | Codd's relational model; Bayer and McCreight's B-tree |
| 1970s | IBM System R and Berkeley's Ingres prove relational databases practical; System R's cost-based optimiser (1979) |
| 1981 | Jim Gray's transaction concepts (Turing Award 1998) |
| 1992 | ARIES recovery algorithm |
| 1996 | The LSM tree paper |
| 2000 | SQLite first released |
| 2006 to 2007 | Google Bigtable and Amazon Dynamo papers spark NoSQL |
| 2005 onward | Column stores return (C-Store, then Vertica, later DuckDB and ClickHouse) |
| 2012 | Google Spanner: globally distributed SQL transactions |

## 16. How AI is changing it

- **Text-to-SQL:** LLMs turn questions into SQL. Treat it as a draft: read the query, check its plan, and never let a model run writes against production without review.
- **Learned components:** research systems replace parts of the engine with models, such as learned indexes that predict a key's position, and learned cardinality estimates for the optimiser. Most production databases still rely mainly on classic statistics.
- **Vector search everywhere:** embeddings made approximate nearest-neighbour indexes (like HNSW graphs) a standard database feature.
- **Tuning assistants:** tools suggest indexes and configuration from query logs; `EXPLAIN` is still how you check them.

---

## Build along

All files are in `code/cs-core/C08-db-internals/`, Python 3 only (SQLite ships with Python).

| File | What it does |
|---|---|
| `kvstore.py` | Bitcask-style store: append-only log, CRC32 per record, fsync, in-memory hash index, tombstones, compaction, crash recovery |
| `btree.py` | Mini B-tree: insert with splits, search, range scan, rule checker |
| `lsm.py` | Toy LSM tree: memtable, sorted runs, newest-first reads, compaction |
| `mvcc.py` | Toy MVCC store: snapshots, versions, first-committer-wins |
| `explain_demo.py` | SQLite `EXPLAIN QUERY PLAN` before and after indexes, with timings |
| `test_db.py` | 8 tests: `python3 -m unittest -v test_db.py` |

The heart of the key-value store. Every record is `crc | key length | value length | key | value`; the index maps each key to where its newest value sits in the file:

```python
# from kvstore.py (simplified)
def put(self, key: str, value: str):
    self.index[key] = self._append(key.encode(), value.encode())  # (offset, length)

def get(self, key: str):
    if key not in self.index:
        return None
    offset, vlen = self.index[key]
    with open(self.path, "rb") as r:       # one seek + one read, whatever the file size
        r.seek(offset)
        return r.read(vlen).decode()
```

Writing `counter` 1000 times grows the log to about 22 KB. `compact()` writes only live keys to a new file and atomically swaps it in with `os.replace`; the log shrinks to 42 bytes. Reopening the store rebuilds the index by replaying the log. The tests run 2000 random puts and deletes against a Python dict, compact, restart and compare, then append garbage to simulate a crash mid-write and check the store recovers its good records and keeps working.

## Key terms

- **Page / slotted page / heap file / buffer pool**
- **Row store / column store / vectorised execution**
- **B-tree / B+ tree / fanout / clustered and secondary index / covering index**
- **LSM tree / memtable / SSTable / compaction / tombstone / Bloom filter / write amplification**
- **Query plan / selectivity / statistics / nested loop, hash and merge joins**
- **ACID / isolation level / dirty read / phantom / lost update / write skew / snapshot isolation**
- **2PL / deadlock / MVCC / VACUUM**
- **WAL / fsync / checkpoint / redo and undo / ARIES**
- **Replication lag / quorum / sharding / two-phase commit / OLTP / OLAP**

## Check yourself

1. Why does a B-tree with 100 keys per node need only about 5 levels for a billion keys, and why does that matter more on disk than in RAM?
2. You have an index on `(city, amount)`. Which of these can use it: `WHERE city = ?`, `WHERE amount = ?`, `WHERE city = ? AND amount > ?`? Explain using the phone book idea.
3. Describe the write skew anomaly with the on-call doctors example. Does snapshot isolation prevent it? What would?
4. In the write-ahead logging rule, what must be on disk before a commit is reported, and how does recovery use the log after a crash?

## Try this next

1. Add **hint files** to `kvstore.py`: after compaction, save the index to a small side file so restart does not need to replay the whole log. Keep the log replay as a fallback and test both.
2. Turn `btree.py` into a B+ tree: values only in leaves, leaves linked, and a range scan that walks the leaf chain. Compare node reads for a range query.
3. In `explain_demo.py`, add a `customers` table, join it to `orders`, and study the plan with and without an index on the join column. Then run `ANALYZE` and see whether anything changes.

## Go deeper (MTech / PhD level)

- *Designing Data-Intensive Applications* by Martin Kleppmann: the best single book on storage engines, replication, partitioning and transactions in real systems.
- *Database System Concepts* by Silberschatz, Korth and Sudarshan: the classic university textbook, with full detail on indexing, query processing and recovery.
- *Database Internals* by Alex Petrov: storage engines (B-trees, LSM trees) and distributed database algorithms, close to real source code.
- C. Mohan and colleagues, "ARIES: A Transaction Recovery Method Supporting Fine-Granularity Locking and Partial Rollbacks Using Write-Ahead Logging" (1992): the recovery algorithm most databases follow.
- Carnegie Mellon University's Database Systems course (15-445/645) by Andy Pavlo: free lecture videos where you build parts of a real database engine.

**Back to:** [README](../../reference/contents.md)
