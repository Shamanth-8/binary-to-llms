# CS Core 8 code: how databases work inside

Code for [CS Core 8: How databases work inside](../../../content/books/cs-core/C08-database-internals.md).
Python 3.10 or newer, standard library only (SQLite ships with Python). Run every command from this folder.
Nothing here writes into this folder: the key-value store demo and tests use a temporary
directory, and the SQLite demo uses an in-memory database.

| File | What it does | Run |
|---|---|---|
| `kvstore.py` | Bitcask-style key-value store: append-only log with a CRC32 per record, fsync on every write, in-memory hash index, tombstones for deletes, compaction with an atomic file swap, recovery that replays the log and cuts off a torn final record | `python3 kvstore.py` |
| `btree.py` | Mini B-tree (minimum degree t): search, insert with node splits, range scan, and a checker for every B-tree rule. The demo loads 100,000 keys with t = 50 | `python3 btree.py` |
| `lsm.py` | Toy LSM tree kept in memory: memtable, flush to sorted runs, newest-first reads with binary search, tombstones, compaction | `python3 lsm.py` |
| `mvcc.py` | Toy MVCC store with snapshot isolation and first-committer-wins conflict detection | `python3 mvcc.py` |
| `explain_demo.py` | SQLite `EXPLAIN QUERY PLAN` on 200,000 rows: full scan vs index search, covering index, expression defeating an index, composite index leftmost-prefix rule, with timings | `python3 explain_demo.py` |
| `test_db.py` | All tests | `python3 -m unittest -v test_db.py` |

## What was tested

8 unit tests, all passing (Python 3.13, SQLite 3.45 on Linux):

- Key-value store: 2000 random puts and deletes compared with a Python dict; compaction shrinks the file; after a restart the rebuilt index matches the dict exactly.
- Key-value store crash test: garbage appended to the log (a simulated half-written record) is detected by its checksum and truncated; earlier records survive and new writes work.
- B-tree: 3000 random inserts for t = 2, 3 and 8, rule check, searches and two range scans compared with a dict; 100,000 sorted inserts with t = 50 stay at height 4 or less.
- LSM tree: 3000 random puts and deletes with periodic compaction, compared with a dict, before and after a final compaction.
- MVCC: a reader keeps its snapshot while a writer commits; a second writer of the same key gets a conflict; writers of different keys both commit.
- SQLite: the plan changes from SCAN to SEARCH USING INDEX after `CREATE INDEX`.

Timings depend on your machine. The exact `EXPLAIN QUERY PLAN` wording can differ slightly between SQLite versions.
