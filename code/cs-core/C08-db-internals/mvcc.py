"""A tiny MVCC (multi-version concurrency control) store with snapshot isolation.

Every write creates a new version stamped with the writing transaction's id.
A transaction sees only versions committed before it started (its snapshot).
Two transactions writing the same key: the first to commit wins, the second aborts.

Run:  python3 mvcc.py
"""
class Conflict(Exception):
    pass


class MVCCStore:
    def __init__(self):
        self.versions = {}          # key -> list of (commit_ts, value); value None = deleted
        self.last_commit = 0        # timestamp of the newest commit

    def begin(self):
        return Txn(self, snapshot=self.last_commit)


class Txn:
    def __init__(self, store, snapshot):
        self.store, self.snapshot = store, snapshot
        self.writes = {}
        self.done = False

    def read(self, key):
        if key in self.writes:                       # read your own writes
            return self.writes[key]
        visible = [v for ts, v in self.store.versions.get(key, []) if ts <= self.snapshot]
        return visible[-1] if visible else None

    def write(self, key, value):
        self.writes[key] = value

    def commit(self):
        s = self.store
        for key in self.writes:                      # first committer wins
            if any(ts > self.snapshot for ts, _ in s.versions.get(key, [])):
                self.done = True
                raise Conflict(f"write-write conflict on {key!r}")
        s.last_commit += 1
        ts = s.last_commit
        for key, value in self.writes.items():
            s.versions.setdefault(key, []).append((ts, value))
        self.done = True
        return ts


if __name__ == "__main__":
    db = MVCCStore()
    t = db.begin(); t.write("balance", 100); t.commit()

    reader = db.begin()                              # takes a snapshot now
    writer = db.begin()
    writer.write("balance", 50); writer.commit()
    print("reader still sees", reader.read("balance"), "(its snapshot); a new txn sees",
          db.begin().read("balance"))

    a, b = db.begin(), db.begin()                    # lost update attempt
    a.write("balance", a.read("balance") + 10)
    b.write("balance", b.read("balance") + 20)
    a.commit()
    try:
        b.commit()
    except Conflict as e:
        print("second committer aborted:", e)
    print("final balance:", db.begin().read("balance"))
    print("versions kept:", db.versions["balance"])
