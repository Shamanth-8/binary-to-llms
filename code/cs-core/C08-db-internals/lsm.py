"""A toy LSM tree: writes go to an in-memory memtable; when it fills up it is
flushed as an immutable sorted run (an "SSTable"); reads check newest first;
compaction merges runs and drops overwritten values and tombstones.

Kept in memory to stay short; real systems write each run to its own file.
Run:  python3 lsm.py
"""
import bisect

TOMB = object()          # marker for a deleted key


class LSM:
    def __init__(self, memtable_limit=4):
        self.memtable = {}
        self.runs = []                         # list of (sorted keys, values); newest last
        self.limit = memtable_limit

    def put(self, key, value):
        self.memtable[key] = value
        if len(self.memtable) >= self.limit:
            self.flush()

    def delete(self, key):
        self.put(key, TOMB)

    def flush(self):
        if self.memtable:
            keys = sorted(self.memtable)
            self.runs.append((keys, [self.memtable[k] for k in keys]))
            self.memtable = {}

    def get(self, key):
        if key in self.memtable:
            v = self.memtable[key]
            return None if v is TOMB else v
        for keys, vals in reversed(self.runs):            # newest run first
            i = bisect.bisect_left(keys, key)              # binary search inside a run
            if i < len(keys) and keys[i] == key:
                return None if vals[i] is TOMB else vals[i]
        return None

    def compact(self):
        merged = {}
        for keys, vals in self.runs:                       # oldest first, newer overwrite
            merged.update(zip(keys, vals))
        keys = sorted(k for k, v in merged.items() if v is not TOMB)
        self.runs = [(keys, [merged[k] for k in keys])] if keys else []


if __name__ == "__main__":
    db = LSM()
    for i, name in enumerate(["asha", "ravi", "meena", "kiran", "dev", "lata", "om"]):
        db.put(name, i)
    db.put("asha", 100)
    db.delete("ravi")
    db.flush()
    print("runs before compaction:", len(db.runs), "| asha =", db.get("asha"), "| ravi =", db.get("ravi"))
    db.compact()
    print("runs after compaction: ", len(db.runs), "| keys:", db.runs[0][0])
