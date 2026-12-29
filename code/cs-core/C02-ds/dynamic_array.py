"""CS Core 2, section 2: a dynamic array (what Python's list does inside)."""


class DynamicArray:
    def __init__(self):
        self._capacity = 1
        self._size = 0
        self._data = [None] * self._capacity   # pretend this is one raw block
        self.copies = 0                        # count element moves, for analysis

    def __len__(self):
        return self._size

    def __getitem__(self, i):
        if not 0 <= i < self._size:
            raise IndexError("index out of range")
        return self._data[i]                   # O(1): address = start + i * size

    def append(self, value):
        if self._size == self._capacity:       # full: double the block
            self._resize(2 * self._capacity)
        self._data[self._size] = value
        self._size += 1

    def _resize(self, new_cap):
        new_data = [None] * new_cap
        for i in range(self._size):            # O(n) copy, but rare
            new_data[i] = self._data[i]
            self.copies += 1
        self._data, self._capacity = new_data, new_cap

    def insert(self, i, value):
        """O(n): everything after i shifts one place right."""
        if self._size == self._capacity:
            self._resize(2 * self._capacity)
        for j in range(self._size, i, -1):
            self._data[j] = self._data[j - 1]
        self._data[i] = value
        self._size += 1

    def pop(self):
        if self._size == 0:
            raise IndexError("pop from empty array")
        self._size -= 1
        value = self._data[self._size]
        self._data[self._size] = None
        return value

    def to_list(self):
        return [self._data[i] for i in range(self._size)]


if __name__ == "__main__":
    a = DynamicArray()
    for k in range(1, 17):
        a.append(k * k)
    a.insert(0, -1)
    print(a.to_list())
    print("size", len(a), "capacity", a._capacity, "element copies", a.copies)
