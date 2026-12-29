"""A simplified Raft LEADER ELECTION, simulated in one process with a fake clock.

What is modelled: terms, follower/candidate/leader roles, randomised election
timeouts, RequestVote with one vote per term, majority wins, heartbeats,
crashes and recoveries, message delay and loss.
What is left out: the log, log matching, and the "candidate's log must be at
least as up to date" rule (there is no log here), so this is NOT a full Raft.

Run:  python3 raft_election.py
"""
import heapq
import random

FOLLOWER, CANDIDATE, LEADER = "follower", "candidate", "leader"
HEARTBEAT = 50                  # ms between leader heartbeats
TIMEOUT = (150, 300)            # election timeout range in ms, as suggested in the Raft paper


class Node:
    def __init__(self, nid, cluster):
        self.id, self.cluster = nid, cluster
        self.term, self.voted_for, self.role = 0, None, FOLLOWER
        self.votes = set()
        self.alive = True
        self.timer_version = 0
        self.reset_timer()

    # -- timers ---------------------------------------------------------
    def reset_timer(self):
        self.timer_version += 1          # older timer events become stale
        delay = self.cluster.rng.uniform(*TIMEOUT)
        self.cluster.schedule(delay, self.id, ("timeout", self.timer_version))

    # -- events ---------------------------------------------------------
    def on_event(self, ev):
        if not self.alive:
            return
        kind = ev[0]
        if kind == "timeout" and ev[1] == self.timer_version and self.role != LEADER:
            self.start_election()
        elif kind == "heartbeat_tick" and self.role == LEADER and ev[1] == self.term:
            for peer in self.cluster.peers(self.id):
                self.cluster.send(self.id, peer, ("append", self.term, self.id))
            self.cluster.schedule(HEARTBEAT, self.id, ("heartbeat_tick", self.term))
        elif kind == "request_vote":
            self.on_request_vote(*ev[1:])
        elif kind == "vote":
            self.on_vote(*ev[1:])
        elif kind == "append":
            self.on_append(*ev[1:])

    def step_down_if_stale(self, term):
        if term > self.term:             # rule for every message: a newer term wins
            self.term, self.voted_for, self.role = term, None, FOLLOWER

    def start_election(self):
        self.term += 1
        self.role, self.voted_for, self.votes = CANDIDATE, self.id, {self.id}
        self.cluster.record(f"node {self.id} times out, becomes candidate for term {self.term}")
        for peer in self.cluster.peers(self.id):
            self.cluster.send(self.id, peer, ("request_vote", self.term, self.id))
        self.reset_timer()               # if this election splits, try again later

    def on_request_vote(self, term, candidate):
        self.step_down_if_stale(term)
        granted = term == self.term and self.voted_for in (None, candidate)
        if granted:
            self.voted_for = candidate
            self.reset_timer()           # granting a vote also delays our own election
        self.cluster.send(self.id, candidate, ("vote", self.term, self.id, granted))

    def on_vote(self, term, voter, granted):
        self.step_down_if_stale(term)
        if self.role == CANDIDATE and term == self.term and granted:
            self.votes.add(voter)
            if len(self.votes) > len(self.cluster.nodes) // 2:
                self.role = LEADER
                self.cluster.record(f"node {self.id} wins term {self.term} with votes {sorted(self.votes)}")
                self.cluster.leaders.setdefault(self.term, set()).add(self.id)
                self.on_event(("heartbeat_tick", self.term))

    def on_append(self, term, leader):
        self.step_down_if_stale(term)
        if term == self.term:
            self.role = FOLLOWER         # a candidate that hears a current leader gives up
            self.reset_timer()


class Cluster:
    def __init__(self, n=5, seed=1, loss=0.0):
        self.rng = random.Random(seed)
        self.now, self.queue, self.seq = 0.0, [], 0
        self.loss = loss
        self.history, self.leaders = [], {}
        self.nodes = {}
        for i in range(n):
            self.nodes[i] = Node(i, self)

    def peers(self, nid):
        return [p for p in self.nodes if p != nid]

    def schedule(self, delay, nid, ev):
        self.seq += 1
        heapq.heappush(self.queue, (self.now + delay, self.seq, nid, ev))

    def send(self, src, dst, msg):
        if self.rng.random() < self.loss:
            return                       # the network ate it
        self.schedule(self.rng.uniform(1, 10), dst, msg)

    def record(self, text):
        self.history.append((round(self.now), text))

    def crash(self, nid):
        self.nodes[nid].alive = False
        self.record(f"node {nid} CRASHES")

    def recover(self, nid):
        n = self.nodes[nid]
        n.alive, n.role = True, FOLLOWER   # term and voted_for survive (Raft keeps them on disk)
        n.reset_timer()
        self.record(f"node {nid} recovers as follower in term {n.term}")

    def run_until(self, t):
        while self.queue and self.queue[0][0] <= t:
            self.now, _, nid, ev = heapq.heappop(self.queue)
            self.nodes[nid].on_event(ev)
        self.now = t

    def leader(self):
        live = [n for n in self.nodes.values() if n.alive and n.role == LEADER]
        top = max((n.term for n in live), default=None)
        return next((n.id for n in live if n.term == top), None)


if __name__ == "__main__":
    c = Cluster(n=5, seed=4)
    c.run_until(1000)
    first = c.leader()
    c.crash(first)
    c.run_until(2000)
    c.recover(first)
    c.run_until(3000)
    for t, text in c.history:
        print(f"t={t:5} ms  {text}")
    print("leader now:", c.leader())
    print("leaders per term:", c.leaders)
