"""CS Core 2, section 5: hash tables, two ways of handling collisions."""


class ChainedHashMap:
    """Separate chaining: each bucket holds a small list of (key, value)."""
    def __init__(self, buckets=8):
        self._buckets = [[] for _ in range(buckets)]
        self._size = 0

    def _bucket(self, key):
        return self._buckets[hash(key) % len(self._buckets)]

    def put(self, key, value):
        bucket = self._bucket(key)
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)      # update existing key
                return
        bucket.append((key, value))
        self._size += 1
        if self._size / len(self._buckets) > 0.75:   # load factor too high
            self._rehash()

    def get(self, key, default=None):
        for k, v in self._bucket(key):
            if k == key:
                return v
        return default

    def remove(self, key):
        bucket = self._bucket(key)
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                self._size -= 1
                return True
        return False

    def _rehash(self):
        old = [pair for b in self._buckets for pair in b]
        self._buckets = [[] for _ in range(2 * len(self._buckets))]
        self._size = 0
        for k, v in old:
            self.put(k, v)

    def __len__(self):
        return self._size


_DELETED = object()   # a "tombstone": keeps probe chains unbroken


class OpenAddressingHashMap:
    """Open addressing with linear probing: on a collision, try the next slot."""
    def __init__(self, capacity=8):
        self._keys = [None] * capacity
        self._vals = [None] * capacity
        self._size = 0

    def _probe(self, key):
        i = hash(key) % len(self._keys)
        while True:
            yield i
            i = (i + 1) % len(self._keys)

    def put(self, key, value):
        if (self._size + 1) / len(self._keys) > 0.5:  # keep it at most half full
            self._grow()
        first_free = None
        for i in self._probe(key):
            k = self._keys[i]
            if k is None:
                slot = first_free if first_free is not None else i
                self._keys[slot], self._vals[slot] = key, value
                self._size += 1
                return
            if k is _DELETED:
                if first_free is None:
                    first_free = i
            elif k == key:
                self._vals[i] = value
                return

    def get(self, key, default=None):
        i = hash(key) % len(self._keys)
        while self._keys[i] is not None:          # stop at a truly empty slot
            if self._keys[i] is not _DELETED and self._keys[i] == key:
                return self._vals[i]
            i = (i + 1) % len(self._keys)         # probe the next slot
        return default

    def remove(self, key):
        for i in self._probe(key):
            k = self._keys[i]
            if k is None:
                return False
            if k is not _DELETED and k == key:
                self._keys[i], self._vals[i] = _DELETED, None
                self._size -= 1
                return True

    def _grow(self):
        pairs = [(k, v) for k, v in zip(self._keys, self._vals)
                 if k is not None and k is not _DELETED]
        self._keys = [None] * (2 * len(self._keys))
        self._vals = [None] * len(self._keys)
        self._size = 0
        for k, v in pairs:
            self.put(k, v)

    def __len__(self):
        return self._size


if __name__ == "__main__":
    for cls in (ChainedHashMap, OpenAddressingHashMap):
        m = cls()
        for i, city in enumerate(["Bengaluru", "Mysuru", "Hubballi", "Mangaluru",
                                  "Belagavi", "Chikkamagaluru", "Udupi"]):
            m.put(city, i)
        m.remove("Hubballi")
        print(cls.__name__, len(m), m.get("Udupi"), m.get("Hubballi"))
