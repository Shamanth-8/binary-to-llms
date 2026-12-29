"""A tiny key-value store in the style of Bitcask:
an append-only log on disk + an in-memory hash index + compaction.

Every record on disk:  crc32 (4 bytes) | key length (4) | value length (4) | key | value
A value length of 0xFFFFFFFF means "deleted" (a tombstone).

Run:  python3 kvstore.py   (works in a temporary folder and cleans up)
"""
import os
import struct
import zlib

HEADER = struct.Struct(">III")      # big-endian: crc, key length, value length
TOMBSTONE = 0xFFFFFFFF


class KVStore:
    def __init__(self, path):
        self.path = path
        self.index = {}                       # key -> (offset of value, value length)
        open(path, "ab").close()              # create the file if it does not exist
        self._recover()
        self.f = open(path, "ab")

    # ---- writing -------------------------------------------------------
    def _append(self, key: bytes, value):
        vlen = TOMBSTONE if value is None else len(value)
        body = struct.pack(">II", len(key), vlen) + key + (value or b"")
        crc = zlib.crc32(body)
        offset = self.f.seek(0, os.SEEK_END)
        self.f.write(struct.pack(">I", crc) + body)
        self.f.flush()
        os.fsync(self.f.fileno())             # make it durable before we say "done"
        return offset + HEADER.size + len(key), vlen

    def put(self, key: str, value: str):
        k, v = key.encode(), value.encode()
        self.index[key] = self._append(k, v)

    def delete(self, key: str):
        if key in self.index:
            self._append(key.encode(), None)
            del self.index[key]

    # ---- reading -------------------------------------------------------
    def get(self, key: str):
        if key not in self.index:
            return None
        offset, vlen = self.index[key]
        with open(self.path, "rb") as r:      # one seek + one read, whatever the file size
            r.seek(offset)
            return r.read(vlen).decode()

    # ---- recovery: rebuild the index by replaying the log -------------
    def _recover(self):
        with open(self.path, "rb") as r:
            data = r.read()
        pos, good_end = 0, 0
        while pos + HEADER.size <= len(data):
            crc, klen, vlen = HEADER.unpack_from(data, pos)
            real_vlen = 0 if vlen == TOMBSTONE else vlen
            end = pos + HEADER.size + klen + real_vlen
            if end > len(data) or zlib.crc32(data[pos + 4:end]) != crc:
                break                          # torn write at the end: stop here
            key = data[pos + HEADER.size: pos + HEADER.size + klen].decode()
            if vlen == TOMBSTONE:
                self.index.pop(key, None)
            else:
                self.index[key] = (pos + HEADER.size + klen, vlen)
            pos = good_end = end
        if good_end < len(data):               # chop off the half-written tail
            with open(self.path, "r+b") as w:
                w.truncate(good_end)

    # ---- compaction: keep only the latest value of each live key ------
    def compact(self):
        tmp = self.path + ".compact"
        live = {k: self.get(k) for k in self.index}
        self.f.close()
        with open(tmp, "wb"):
            pass
        new = KVStore(tmp)
        for k, v in live.items():
            new.put(k, v)
        new.close()
        os.replace(tmp, self.path)             # atomic swap on POSIX systems
        self.index = {}
        self._recover()
        self.f = open(self.path, "ab")

    def size_on_disk(self):
        return os.path.getsize(self.path)

    def close(self):
        self.f.close()


if __name__ == "__main__":
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, "data.log")
        db = KVStore(path)
        for i in range(1000):
            db.put("counter", str(i))          # 1000 versions of one key
        db.put("city", "Bangalore")
        db.delete("city")
        db.put("name", "Asha")
        print("counter =", db.get("counter"), "| city =", db.get("city"))
        print("log size before compaction:", db.size_on_disk(), "bytes")
        db.compact()
        print("log size after compaction: ", db.size_on_disk(), "bytes")
        db.close()
        db2 = KVStore(path)                    # "restart": index rebuilt from the log
        print("after restart: counter =", db2.get("counter"), "name =", db2.get("name"))
        db2.close()
