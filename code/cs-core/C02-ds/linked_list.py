"""CS Core 2, section 3: a singly linked list."""


class Node:
    __slots__ = ("value", "next")

    def __init__(self, value, next=None):
        self.value = value
        self.next = next


class LinkedList:
    def __init__(self):
        self.head = None
        self.size = 0

    def push_front(self, value):          # O(1)
        self.head = Node(value, self.head)
        self.size += 1

    def find(self, value):                # O(n): must walk from the head
        node = self.head
        while node:
            if node.value == value:
                return node
            node = node.next
        return None

    def remove(self, value):              # O(n) to find, O(1) to unlink
        prev, node = None, self.head
        while node:
            if node.value == value:
                if prev:
                    prev.next = node.next
                else:
                    self.head = node.next
                self.size -= 1
                return True
            prev, node = node, node.next
        return False

    def reverse(self):                    # classic interview question
        prev, node = None, self.head
        while node:
            node.next, prev, node = prev, node, node.next
        self.head = prev

    def __iter__(self):
        node = self.head
        while node:
            yield node.value
            node = node.next


if __name__ == "__main__":
    ll = LinkedList()
    for x in [4, 3, 2, 1]:
        ll.push_front(x)
    print("list:", list(ll))
    ll.remove(3)
    ll.reverse()
    print("after remove(3) and reverse:", list(ll))
