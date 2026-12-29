# CS Core C9: Distributed systems

**For:** anyone who has deployed an app and wants to understand what really happens when it runs on many machines that can fail independently · **Before this:** [Lesson 13](../main-path/13-how-modern-software-is-built.md) · **Time to read:** about 45 minutes, plus 2 to 3 hours for the build-alongs

## What you'll learn

- Why we distribute at all, and the eight fallacies that trip everyone up
- Latency numbers every engineer should feel in their bones
- Time without a shared clock: Lamport clocks and vector clocks
- Replication, consistency models, CAP and PACELC
- Consensus: the idea behind Paxos, and Raft step by step; leader election
- Partitioning with consistent hashing, message queues and the Kafka idea
- Idempotency and retries, MapReduce and Spark, microservices at scale
- Build along: a consistent-hashing ring, a Lamport and vector clock simulation, a Raft leader-election simulation, plus retries and MapReduce demos

All code is in [code/cs-core/C09-distributed/](../../../code/cs-core/C09-distributed/README.md).

---

## 1. Why distribute, and what it costs

A **distributed system** is a set of computers that talk over a network and try to look like one system to the user. Leslie Lamport's joke definition: "one in which the failure of a computer you didn't even know existed can render your own computer unusable."

We distribute for four reasons:

1. **Scale:** one machine cannot store all of YouTube or serve every UPI payment.
2. **Fault tolerance:** if one machine dies, others carry on.
3. **Latency:** put servers near users, in Mumbai as well as Virginia.
4. **Organisation:** separate teams own separate services (Lesson 13).

The price is **partial failure**. On one machine, a crash stops everything, which is simple. Across machines, one node can be dead, slow, or cut off while the others run, and **you cannot tell these apart**: a request with no reply might never have arrived, might have been processed with the reply lost, or might still be running. Almost every idea in this lesson is a way to live with that uncertainty.

## 2. The eight fallacies

Engineers at Sun Microsystems (Peter Deutsch listed seven around 1994; James Gosling added the eighth) wrote down false assumptions people make about networks:

| Fallacy | Reality |
|---|---|
| 1. The network is reliable | Packets drop, cables get cut, switches reboot |
| 2. Latency is zero | Every call costs time; many small calls add up |
| 3. Bandwidth is infinite | Big payloads queue and slow everything |
| 4. The network is secure | Assume eavesdroppers; encrypt (TLS) and authenticate |
| 5. Topology doesn't change | Servers come and go, IPs change, containers move |
| 6. There is one administrator | Different teams, clouds and companies run different parts |
| 7. Transport cost is zero | Serialisation costs CPU; cloud data transfer costs money |
| 8. The network is homogeneous | Different hardware, OS versions and protocols coexist |

Code that assumes any of these works on a laptop and fails in production.

## 3. Latency numbers to feel

Rough orders of magnitude, popularised by Jeff Dean and Peter Norvig:

| Operation | Rough time | Scaled so 1 ns = 1 second |
|---|---|---|
| L1 cache read | 1 ns | 1 second |
| Main memory read | 100 ns | about 2 minutes |
| Random read, NVMe SSD | 20 to 100 µs | 6 hours to a day |
| Round trip inside one data centre | about 0.5 ms | about 6 days |
| Random read, hard disk | about 10 ms | about 4 months |
| Round trip Bangalore to California | well over 150 ms | over 5 years |

The last row is physics: light in optical fibre covers about 200 km per millisecond, Bangalore to California is roughly 14,000 km, so even a perfect straight cable needs about 140 ms there and back. Lessons: avoid chatty protocols (batch requests), cache close to the user, and never put a cross-continent call inside a loop.

## 4. Time and clocks

### 4.1 Why wall clocks fail

Each machine's quartz clock drifts. **NTP** (Network Time Protocol) corrects it, typically to within milliseconds, but clocks can still jump backwards after a correction. So "event A has an earlier timestamp than B" does not prove A happened first. Timestamps from different machines are hints, not truth. (Google's Spanner solves this with GPS receivers and atomic clocks that bound the uncertainty, then waits out that uncertainty before committing.)

### 4.2 Happens-before and Lamport clocks

In 1978 Leslie Lamport defined **happens-before** (written A → B): A → B if A and B are on the same process and A came first, or A is sending a message and B is receiving it, or there is a chain of these. If neither A → B nor B → A, the events are **concurrent**: neither could have influenced the other.

A **Lamport clock** is one counter per process:

1. Before each local event or send, add 1.
2. Attach the counter to every message.
3. On receive, set counter = max(own, received) + 1.

```python
# from clocks.py (simplified: the event log is left out)
class LamportProcess:
    def __init__(self, name):
        self.name, self.clock, self.log = name, 0, []

    def send(self, what):
        self.clock += 1
        return (self.clock, what)                   # the timestamp travels with the message

    def receive(self, msg):
        ts, what = msg
        self.clock = max(self.clock, ts) + 1        # jump ahead of the sender
```

Guarantee: if A → B then L(A) < L(B). Sorting by (counter, process name) gives a **total order** every node agrees on, useful for things like fair lock queues. But the reverse does not hold: L(A) < L(B) does not mean A caused B.

### 4.3 Vector clocks

A **vector clock** keeps one counter *per process*. Tick your own entry on each event; on receive, take the element-wise max and then tick. Now: A → B exactly when A's vector is ≤ B's in every entry and not equal. If neither is ≤ the other, they are concurrent.

```
P: a = [1,0,0], sends [2,0,0]       Q: b = [0,1,0], receives -> c = [2,2,0]
compare(a, c) = before      compare(a, b) = concurrent
```

Dynamo-style databases used vector clocks to detect conflicting writes made concurrently on different replicas, then kept both versions for the application to merge.

## 5. Replication and consistency models

Replication (CS Core 8, section 12) keeps copies of data on several nodes. The hard question is what readers may see while copies disagree. A **consistency model** is the contract:

| Model | Promise | Everyday picture |
|---|---|---|
| **Linearizability** (strong) | Every operation appears to happen at one instant between its start and end; everyone sees one up-to-date copy | A single bank ledger |
| **Sequential** | All nodes see operations in the same order, consistent with each process's own order | |
| **Causal** | Effects never appear before their causes; concurrent ops may be seen in different orders | A reply never shows before the comment it answers |
| **Read-your-writes** | You always see your own updates | You change your profile photo and see it at once |
| **Monotonic reads** | You never see older data after newer data | The like count never goes backwards on refresh |
| **Eventual** | If writes stop, replicas converge eventually | DNS changes spreading |

Stronger models need more coordination, so they cost latency and availability. Many systems mix: strong for payments, eventual for view counts.

## 6. CAP and PACELC

**CAP** (Eric Brewer's conjecture in 2000, proved by Seth Gilbert and Nancy Lynch in 2002) says: when a **network partition** splits the nodes, a system must choose between

- **Consistency** (linearizability): refuse or delay requests that cannot see the latest data, or
- **Availability:** every working node answers, possibly with stale data.

The common slogan "pick two of three" is misleading: partitions are not optional, so the real choice is C or A **during a partition**. A bank ledger picks C; a shopping cart or social feed often picks A.

**PACELC** (Daniel Abadi) completes the picture: if there is a Partition, choose Availability or Consistency; **E**lse, in normal operation, choose **L**atency or **C**onsistency, because waiting for replicas to agree costs time even when nothing is broken. Spanner is PC/EC; Cassandra with its default settings leans PA/EL.

## 7. Consensus

**Consensus** means getting several nodes to agree on one value (or a sequence of values, a log) even when some crash and messages are delayed. It underlies leader election, configuration stores, distributed locks and replicated databases.

A key result: **FLP impossibility** (Fischer, Lynch and Paterson, 1985) proves that in a fully asynchronous network, where messages can be delayed without limit, no deterministic algorithm can guarantee consensus will finish if even one node may crash. Practical algorithms escape by using timeouts: they are always **safe** (never disagree) and finish whenever the network behaves well enough for a while.

**Majorities** are the core trick. With 2f + 1 nodes, any two majorities share at least one node, so two conflicting decisions can never both win. That is why clusters have 3 nodes (survive 1 failure) or 5 (survive 2).

### 7.1 Paxos, the idea

Leslie Lamport's **Paxos** (written in 1989, published in 1998) works in two phases. A proposer picks a unique, increasing proposal number n. **Phase 1:** it asks a majority to promise to ignore proposals numbered below n; each replies with any value it already accepted. **Phase 2:** it asks the majority to accept a value, which must be the highest-numbered value reported in phase 1 if there was one, otherwise its own. Once a majority accepts, the value is chosen forever. Paxos is correct but famously hard to understand and to turn into a full system. Google's Chubby lock service used it.

### 7.2 Raft, step by step

Diego Ongaro and John Ousterhout designed **Raft** (2014) to be understandable. It powers etcd (the store behind Kubernetes), Consul, CockroachDB and many more.

**Roles.** Each node is a **follower**, **candidate** or **leader**. Time is divided into **terms**, numbered 1, 2, 3, ...; each term has at most one leader.

**Election:**

1. Followers expect regular **heartbeats** from a leader. Each has a **randomised election timeout** (the Raft paper suggests 150 to 300 ms).
2. If the timeout passes with no heartbeat, the follower becomes a **candidate**: it increments its term, votes for itself, and sends **RequestVote** to everyone.
3. Each node grants **at most one vote per term**, to the first candidate that asks (and, in full Raft, only if the candidate's log is at least as up to date as its own).
4. A candidate with votes from a **majority** becomes leader and starts sending heartbeats, which stop others from starting elections.
5. If two candidates split the vote, nobody wins; their timeouts expire at different random moments and a new election in a higher term usually succeeds quickly. Randomness breaks the ties.
6. **Any node that sees a higher term immediately steps down to follower** and adopts that term. A stale leader returning from a partition learns it is no longer in charge.

**Log replication:** the leader appends each client command to its log and sends it to followers (in the same messages as heartbeats). Once a majority has stored an entry, it is **committed**, and every node applies committed entries to its state machine in order. Because the election rule only lets an up-to-date node win, a new leader always holds every committed entry.

Our simulation models elections (roles, terms, random timeouts, one vote per term, majority, heartbeats, crashes, message delay and loss) but leaves out the log. The core of the vote handling:

```python
# from raft_election.py (simplified: logging and the first heartbeat are left out)
def step_down_if_stale(self, term):
    if term > self.term:                 # a newer term always wins
        self.term, self.voted_for, self.role = term, None, FOLLOWER

def on_request_vote(self, term, candidate):
    self.step_down_if_stale(term)
    granted = term == self.term and self.voted_for in (None, candidate)
    if granted:
        self.voted_for = candidate
        self.reset_timer()
    self.cluster.send(self.id, candidate, ("vote", self.term, self.id, granted))

def on_vote(self, term, voter, granted):
    self.step_down_if_stale(term)
    if self.role == CANDIDATE and term == self.term and granted:
        self.votes.add(voter)
        if len(self.votes) > len(self.cluster.nodes) // 2:
            self.role = LEADER           # majority reached
```

A run with 5 nodes (fake clock, seed 4):

```
t=  160 ms  node 4 times out, becomes candidate for term 1
t=  165 ms  node 1 times out, becomes candidate for term 1
t=  171 ms  node 4 wins term 1 with votes [2, 3, 4]
t= 1000 ms  node 4 CRASHES
t= 1142 ms  node 1 times out, becomes candidate for term 2
t= 1158 ms  node 1 wins term 2 with votes [0, 1, 3]
t= 2000 ms  node 4 recovers as follower in term 1
```

Two candidates competed in term 1 and one still won cleanly. The tests run 180 simulations (60 seeds × 0%, 10% and 30% message loss) with a leader crash and check **election safety**: never two leaders in one term. They also check a new leader appears after a crash, and that with only 2 of 5 nodes alive nobody can win.

### 7.3 Leader election in practice

Many systems do not run Raft themselves; they ask a consensus service (etcd, ZooKeeper, Consul) for a **lease**: "you are leader for the next 10 seconds", renewed regularly. Danger: an old leader paused by a long garbage collection may wake up still believing it leads. The fix is a **fencing token**, an increasing number issued with each lease (Raft's term plays this role); storage rejects writes carrying an older token.

## 8. Partitioning and consistent hashing

To spread keys over N servers, the naive rule is `server = hash(key) % N`. Add one server and N changes, so almost every key moves. Measured in `consistent_hash.py` with 100,000 keys, going from 4 to 5 servers: **79.9% of keys move** under `% N`.

**Consistent hashing** (Karger and colleagues, 1997) places servers and keys on a ring of hash values. A key belongs to the first server clockwise from it. Adding a server only takes keys from its clockwise neighbour; same experiment: **19.6% move**, close to the ideal 1/5. Each server is placed at many points (**virtual nodes**, 100 each here) so load evens out.

```python
# from consistent_hash.py
def add(self, node):
    for i in range(self.vnodes):
        p = h(f"{node}#{i}")                # many points per server smooth the load
        bisect.insort(self.points, p)
        self.owner[p] = node

def lookup(self, key):
    i = bisect.bisect_right(self.points, h(key)) % len(self.points)   # first point clockwise
    return self.owner[self.points[i]]
```

`lookup_n(key, 3)` returns the next 3 distinct servers clockwise, which is how Dynamo-style stores choose replicas. Note that `h` uses MD5 rather than Python's `hash()`, which changes between runs. Amazon's Dynamo (the ancestor of DynamoDB), Cassandra and many caches and load balancers use this idea.

## 9. Message queues and the Kafka idea

Instead of service A calling service B directly (both must be up, A waits), A can drop a message into a **queue** and move on. Queues absorb traffic spikes, decouple teams and let work be retried.

**Apache Kafka** (built at LinkedIn, open-sourced in 2011) reframed the queue as a **distributed append-only log**, the same idea as the write-ahead log in CS Core 8:

- A **topic** is split into **partitions**; each partition is an ordered, replicated log on disk.
- Producers append; messages get increasing **offsets**. Messages with the same key go to the same partition, so their order is kept.
- Consumers track their own offset, so many independent consumers can read the same data, and a new one can replay history.
- A **consumer group** splits partitions among its members for parallel processing.

**Delivery guarantees:** **at-most-once** (may lose messages), **at-least-once** (may duplicate, the usual default), and **exactly-once**, which in practice means at-least-once delivery plus idempotent or transactional processing. That leads to the next section.

## 10. Idempotency and retries

Timeouts force retries, and retries cause duplicates when only the reply was lost. An operation is **idempotent** if doing it twice has the same effect as once: "set balance to 500" is, "add 100" is not.

The standard fix is an **idempotency key**: the client generates a unique id per logical operation and sends it with every retry; the server stores the result under that key and replays it for repeats. Payment APIs work this way.

```python
# from idempotency.py
def handle(self, amount, key):
    if self.use_keys and key in self.seen:
        return self.seen[key]              # replay the saved answer, do no new work
    self.balance_charged += amount
    response = f"charged {amount}"
    if self.use_keys:
        self.seen[key] = response
    return response
```

Simulating 1000 payments of 100 over a network losing 20% of requests and 20% of replies:

```
idempotency keys=False: charged 127,100 for 100,000 of real payments (+27,100 extra)
idempotency keys=True : charged 100,000 for 100,000 of real payments (+0 extra)
```

Retry etiquette: retry only safe or idempotent operations, use **exponential backoff** (wait 100 ms, 200, 400, ...) with random **jitter** so thousands of clients don't retry in lockstep, cap the attempts, and always set **timeouts**.

## 11. MapReduce and Spark

In 2004 Jeffrey Dean and Sanjay Ghemawat at Google published **MapReduce**: write two small functions and the framework runs them over thousands of machines, handling distribution and failures.

1. **Map:** turn each input record into (key, value) pairs.
2. **Shuffle:** group all values by key, moving data across the network.
3. **Reduce:** combine each key's values.

```python
# from mapreduce.py
def map_fn(line):
    return [(word.strip(".,!?").lower(), 1) for word in line.split() if word.strip(".,!?")]

def reduce_fn(item):
    key, values = item
    return key, sum(values)
# word_count runs map_fn in a pool of worker processes, shuffles, then reduces
```

If a worker dies, the framework re-runs its piece, which is safe because map and reduce are deterministic functions of their input. Hadoop was the open-source version.

MapReduce wrote intermediate results to disk between steps, which was slow for iterative jobs like ML training. **Apache Spark** (Matei Zaharia and colleagues, UC Berkeley's AMPLab, around 2010) kept data in memory as **resilient distributed datasets**: each dataset remembers the steps that built it (its **lineage**), so a lost partition is recomputed instead of restored from a copy. Spark's DataFrame API now looks much like pandas or SQL (Lesson 11, Track 5).

## 12. Microservices at scale

Lesson 13 introduced microservices. At scale, the distributed-systems problems above show up as patterns:

| Problem | Pattern |
|---|---|
| Where is service B right now? | **Service discovery** (DNS, Kubernetes services, Consul) and load balancers |
| B is slow, and A's threads pile up waiting | **Timeouts**, **circuit breakers** (stop calling a failing service for a while), **bulkheads** (separate resource pools) |
| One user request touches 20 services | **Distributed tracing** (OpenTelemetry) with a trace id passed along every call |
| An order must update payments and stock atomically | **Sagas**: a sequence of local transactions with compensating actions on failure, instead of distributed locks |
| Write to the database and publish an event atomically | **Outbox pattern**: write the event to a table in the same transaction, a relay publishes it |
| Deployments break things | Rolling and canary deploys, feature flags, autoscaling on Kubernetes (Track 9) |

A widely shared lesson: don't start with microservices. A well-structured single service is far easier until team size or scale forces the split.

## 13. How this field got here

| Year | Milestone |
|---|---|
| 1978 | Lamport's "Time, Clocks, and the Ordering of Events in a Distributed System" |
| 1982 | The Byzantine Generals Problem (Lamport, Shostak, Pease): agreement when nodes may lie |
| 1985 | FLP impossibility result |
| 1989 to 1998 | Paxos written, then published |
| 1994 | The fallacies of distributed computing |
| 1997 | Consistent hashing |
| 2000 to 2002 | CAP conjecture and proof |
| 2003 to 2007 | Google File System, MapReduce, Bigtable, Chubby; Amazon Dynamo |
| 2008 | Bitcoin: consensus among strangers using proof of work |
| 2010 to 2014 | Spark, Kafka, Spanner, Raft, Kubernetes (2014) |

## 14. How AI is changing it

- **Training is a distributed system.** Large models train on thousands of GPUs using data parallelism (each GPU trains on different data, gradients are averaged with an **all-reduce** operation), plus tensor and pipeline parallelism to split the model itself. Checkpointing, stragglers and failed GPUs are this lesson's problems at enormous scale.
- **Serving models** relies on load balancing, batching, caching and queues, exactly sections 8 to 10.
- **AI for operations:** models help sift logs and traces to find the cause of an incident. They suggest; humans confirm.
- **Agents as distributed systems:** multi-agent systems face the same issues: timeouts, retries, duplicate actions and the need for idempotency when an agent's tool call might run twice.

---

## Build along

All files are in `code/cs-core/C09-distributed/`, Python 3 standard library only.

| File | What it does |
|---|---|
| `consistent_hash.py` | Ring with virtual nodes, replica lookup, comparison with `hash % N` |
| `clocks.py` | Lamport clocks across three processes; vector clocks and the before/after/concurrent test |
| `raft_election.py` | Simplified Raft leader election with a fake clock, crashes, delay and loss |
| `idempotency.py` | Payments over a lossy network, with and without idempotency keys |
| `mapreduce.py` | Word count with map, shuffle and reduce on a process pool |
| `test_distributed.py` | 9 tests: `python3 -m unittest -v test_distributed.py` |

Everything runs in one process, so it is a model of distribution rather than the real thing. That is deliberate: a fake clock and seeded randomness make every run repeatable, which is how real systems are tested too (deterministic simulation testing).

## Key terms

- **Partial failure / partition / eight fallacies**
- **Happens-before / Lamport clock / vector clock / concurrent events**
- **Linearizability / causal / read-your-writes / eventual consistency**
- **CAP / PACELC**
- **Consensus / FLP / majority quorum / Paxos / Raft / term / heartbeat / election timeout**
- **Lease / fencing token**
- **Consistent hashing / virtual node**
- **Topic / partition / offset / consumer group / at-least-once / exactly-once**
- **Idempotency key / exponential backoff / jitter**
- **MapReduce / shuffle / Spark / lineage**
- **Service discovery / circuit breaker / saga / outbox / distributed tracing**

## Check yourself

1. A request to another service timed out. List the three things that might have happened, and explain why retrying is safe only for idempotent operations.
2. Events A and B have Lamport timestamps 3 and 7. Can you conclude A caused B? What would vector clocks let you conclude?
3. Explain why Raft uses randomised election timeouts and why a 5-node cluster survives 2 failures but not 3.
4. Why does `hash(key) % N` move about 80% of keys when going from 4 to 5 servers, while consistent hashing moves about 20%?

## Try this next

1. Add **log replication** to `raft_election.py`: the leader appends commands, followers store them, and an entry is committed once a majority has it. Add the "candidate's log must be at least as up to date" vote rule and a test that no committed entry is ever lost after leader crashes.
2. Add weights to `consistent_hash.py` so a server with twice the capacity gets twice the virtual nodes, and test that its share of keys roughly doubles.
3. Add exponential backoff with jitter to `idempotency.py` (simulated time, not real sleeps) and measure how many attempts the slowest payment needed.

## Go deeper (MTech / PhD level)

- *Designing Data-Intensive Applications* by Martin Kleppmann: replication, partitioning, consistency and consensus, explained for working engineers.
- *Distributed Systems* by Maarten van Steen and Andrew Tanenbaum: a complete textbook, free from the authors' site.
- Diego Ongaro and John Ousterhout, "In Search of an Understandable Consensus Algorithm" (2014): the Raft paper, with the full rules on one page.
- Leslie Lamport, "Time, Clocks, and the Ordering of Events in a Distributed System" (1978) and "Paxos Made Simple" (2001): the foundations, in his own clear words.
- MIT's 6.824 (now 6.5840) Distributed Systems course: lectures plus labs where you implement Raft and a sharded key-value store in Go.

**Back to:** [README](../../reference/contents.md)
