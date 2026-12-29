"""CS Core 2, section 4: stack, queue (circular buffer) and deque."""


class Stack:
    """Last in, first out. A Python list's end is a perfect stack."""
    def __init__(self):
        self._items = []

    def push(self, x):
        self._items.append(x)

    def pop(self):
        return self._items.pop()

    def peek(self):
        return self._items[-1]

    def __len__(self):
        return len(self._items)


def balanced(text):
    """Use a stack to check brackets: '([]{})' is fine, '(]' is not."""
    pairs = {")": "(", "]": "[", "}": "{"}
    st = []                      # a plain list used as a stack
    for ch in text:
        if ch in "([{":
            st.append(ch)
        elif ch in pairs:
            if not st or st.pop() != pairs[ch]:
                return False
    return not st


class Queue:
    """First in, first out, on a fixed-size circular buffer.
    list.pop(0) would be O(n); here both ends are O(1)."""
    def __init__(self, capacity=8):
        self._buf = [None] * capacity
        self._head = 0          # index of the front item
        self._size = 0

    def enqueue(self, x):
        if self._size == len(self._buf):
            self._grow()
        tail = (self._head + self._size) % len(self._buf)   # wrap around
        self._buf[tail] = x
        self._size += 1

    def dequeue(self):
        if self._size == 0:
            raise IndexError("dequeue from empty queue")
        x = self._buf[self._head]
        self._buf[self._head] = None
        self._head = (self._head + 1) % len(self._buf)
        self._size -= 1
        return x

    def _grow(self):
        old = [self._buf[(self._head + i) % len(self._buf)] for i in range(self._size)]
        self._buf = old + [None] * len(old)
        self._head = 0

    def __len__(self):
        return self._size


class Deque:
    """Double-ended queue on a doubly linked list: O(1) at both ends."""
    class _Node:
        __slots__ = ("v", "prev", "next")

        def __init__(self, v):
            self.v, self.prev, self.next = v, None, None

    def __init__(self):
        self.front = self.back = None
        self.size = 0

    def push_front(self, v):
        n = self._Node(v)
        n.next = self.front
        if self.front:
            self.front.prev = n
        else:
            self.back = n
        self.front = n
        self.size += 1

    def push_back(self, v):
        n = self._Node(v)
        n.prev = self.back
        if self.back:
            self.back.next = n
        else:
            self.front = n
        self.back = n
        self.size += 1

    def pop_front(self):
        n = self.front
        self.front = n.next
        if self.front:
            self.front.prev = None
        else:
            self.back = None
        self.size -= 1
        return n.v

    def pop_back(self):
        n = self.back
        self.back = n.prev
        if self.back:
            self.back.next = None
        else:
            self.front = None
        self.size -= 1
        return n.v


if __name__ == "__main__":
    print("balanced('{[()()]}'):", balanced("{[()()]}"), " balanced('(]'):", balanced("(]"))
    q = Queue(capacity=2)
    for x in "abcde":
        q.enqueue(x)
    print("queue order:", [q.dequeue() for _ in range(5)])
    d = Deque()
    d.push_back(2); d.push_back(3); d.push_front(1)
    print("deque:", d.pop_front(), d.pop_back(), d.pop_front())
