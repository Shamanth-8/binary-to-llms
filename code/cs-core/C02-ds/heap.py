"""CS Core 2, section 8: binary min-heap and priority queue."""


class MinHeap:
    """A complete binary tree stored in a list.
    For index i: parent (i-1)//2, children 2i+1 and 2i+2. No pointers needed."""
    def __init__(self):
        self._a = []

    def push(self, x):                      # O(log n)
        a = self._a
        a.append(x)
        i = len(a) - 1
        while i > 0 and a[(i - 1) // 2] > a[i]:      # sift up
            p = (i - 1) // 2
            a[i], a[p] = a[p], a[i]
            i = p

    def pop(self):                          # O(log n)
        a = self._a
        if not a:
            raise IndexError("pop from empty heap")
        top = a[0]
        last = a.pop()
        if a:
            a[0] = last
            self._sift_down(0)
        return top

    def _sift_down(self, i):
        a, n = self._a, len(self._a)
        while True:
            smallest, l, r = i, 2 * i + 1, 2 * i + 2
            if l < n and a[l] < a[smallest]:
                smallest = l
            if r < n and a[r] < a[smallest]:
                smallest = r
            if smallest == i:
                return
            a[i], a[smallest] = a[smallest], a[i]
            i = smallest

    def peek(self):
        return self._a[0]

    def __len__(self):
        return len(self._a)


if __name__ == "__main__":
    h = MinHeap()
    for x in [5, 3, 8, 1, 9, 2]:
        h.push(x)
    print("heap list:", h._a)
    print("popped in order:", [h.pop() for _ in range(6)])
    # Priority queue: push (priority, item) tuples; smaller number = more urgent
    pq = MinHeap()
    for task in [(3, "reply to mail"), (1, "fix prod bug"), (2, "code review")]:
        pq.push(task)
    print("next task:", pq.pop())
