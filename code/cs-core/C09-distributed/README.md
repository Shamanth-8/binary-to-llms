# CS Core 9 code: distributed systems

Code for [CS Core 9: Distributed systems](../../../content/books/cs-core/C09-distributed-systems.md).
Python 3.10 or newer, standard library only. Run every command from this folder.
Everything runs inside one process with a simulated network and clock, so runs are repeatable.

| File | What it does | Run |
|---|---|---|
| `consistent_hash.py` | Consistent-hashing ring with virtual nodes and replica lookup; measures how many of 100,000 keys move when going from 4 to 5 servers, compared with `hash % N` | `python3 consistent_hash.py` |
| `clocks.py` | Lamport clocks across three processes exchanging messages; vector clocks with a before / after / concurrent comparison | `python3 clocks.py` |
| `raft_election.py` | Simplified Raft leader election: terms, follower / candidate / leader, randomised timeouts, one vote per term, majority, heartbeats, crash and recovery, message delay and loss. No log replication | `python3 raft_election.py` |
| `idempotency.py` | 1000 payments over a network that loses 20% of requests and 20% of replies, with retries, with and without idempotency keys | `python3 idempotency.py` |
| `mapreduce.py` | Word count with map, shuffle and reduce, using a `multiprocessing` pool for the map and reduce phases | `python3 mapreduce.py` |
| `test_distributed.py` | All tests | `python3 -m unittest -v test_distributed.py` |

## What was tested

9 unit tests, all passing (Python 3.13 on Linux):

- Consistent hashing: fewer than 30% of 20,000 keys move when a fifth server joins (ideal 20%), every moved key moves to the new server, and removing it restores the original mapping; replica lists hold 3 distinct servers starting with the key's owner.
- Clocks: a Lamport receive jumps past the sender's timestamp; vector clocks correctly report before, after and concurrent.
- Raft election safety: 180 simulations (60 seeds, 0%, 10% and 30% message loss, leader crashed mid-run) never produce two leaders in the same term.
- Raft liveness: for 30 seeds a different leader is elected after the first one crashes; with only 2 of 5 nodes alive no new leader is ever elected.
- Idempotency keys give exactly 100,000 charged; without keys the total is higher.
- MapReduce word count matches `collections.Counter`.

Not covered: real network sockets and real multiple machines. The Raft code is an election-only teaching model, not a full Raft implementation.
