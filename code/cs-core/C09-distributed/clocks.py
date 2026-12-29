"""Lamport clocks and vector clocks, simulated with three processes.

Run:  python3 clocks.py
"""


class LamportProcess:
    def __init__(self, name):
        self.name, self.clock, self.log = name, 0, []

    def local(self, what):
        self.clock += 1
        self.log.append((self.clock, self.name, what))
        return self.clock

    def send(self, what):
        self.clock += 1
        self.log.append((self.clock, self.name, f"send {what}"))
        return (self.clock, what)                     # the timestamp travels with the message

    def receive(self, msg):
        ts, what = msg
        self.clock = max(self.clock, ts) + 1          # jump ahead of the sender
        self.log.append((self.clock, self.name, f"recv {what}"))


class VectorProcess:
    def __init__(self, i, n):
        self.i, self.v = i, [0] * n

    def tick(self):
        self.v[self.i] += 1
        return list(self.v)

    def send(self):
        return self.tick()

    def receive(self, other):
        self.v = [max(a, b) for a, b in zip(self.v, other)]
        return self.tick()


def compare(a, b):
    """'before', 'after', 'equal' or 'concurrent' for two vector timestamps."""
    if a == b:
        return "equal"
    if all(x <= y for x, y in zip(a, b)):
        return "before"
    if all(x >= y for x, y in zip(a, b)):
        return "after"
    return "concurrent"


if __name__ == "__main__":
    p, q, r = LamportProcess("P"), LamportProcess("Q"), LamportProcess("R")
    p.local("edit doc")
    m1 = p.send("m1")
    q.local("read cache")
    q.receive(m1)
    m2 = q.send("m2")
    r.local("boot")
    r.receive(m2)
    events = sorted(p.log + q.log + r.log, key=lambda e: (e[0], e[1]))  # ties broken by name
    for ts, who, what in events:
        print(f"  L={ts}  {who}: {what}")

    P, Q, R = VectorProcess(0, 3), VectorProcess(1, 3), VectorProcess(2, 3)
    a = P.tick()               # P does something
    msg = P.send()
    b = Q.tick()               # Q does something on its own
    c = Q.receive(msg)
    d = R.tick()
    print("a vs c:", a, c, compare(a, c))
    print("a vs b:", a, b, compare(a, b))
    print("b vs d:", b, d, compare(b, d))
