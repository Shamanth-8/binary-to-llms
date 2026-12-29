"""CS Core 2, sections 6 and 7: binary trees and binary search trees."""


class TreeNode:
    __slots__ = ("key", "left", "right")

    def __init__(self, key):
        self.key, self.left, self.right = key, None, None


class BST:
    def __init__(self):
        self.root = None

    def insert(self, key):
        if self.root is None:
            self.root = TreeNode(key)
            return
        node = self.root
        while True:
            if key < node.key:
                if node.left is None:
                    node.left = TreeNode(key)
                    return
                node = node.left
            elif key > node.key:
                if node.right is None:
                    node.right = TreeNode(key)
                    return
                node = node.right
            else:
                return                      # no duplicates

    def contains(self, key):
        node = self.root
        while node:
            if key == node.key:
                return True
            node = node.left if key < node.key else node.right
        return False

    def delete(self, key):
        self.root = self._delete(self.root, key)

    def _delete(self, node, key):
        if node is None:
            return None
        if key < node.key:
            node.left = self._delete(node.left, key)
        elif key > node.key:
            node.right = self._delete(node.right, key)
        else:
            if node.left is None:           # 0 or 1 child: lift the child up
                return node.right
            if node.right is None:
                return node.left
            succ = node.right               # 2 children: use the smallest key
            while succ.left:                # in the right subtree
                succ = succ.left
            node.key = succ.key
            node.right = self._delete(node.right, succ.key)
        return node

    def inorder(self):
        """Left, node, right. For a BST this gives the keys sorted."""
        out = []

        def walk(n):
            if n:
                walk(n.left)
                out.append(n.key)
                walk(n.right)
        walk(self.root)
        return out

    def preorder(self):
        out = []

        def walk(n):
            if n:
                out.append(n.key)
                walk(n.left)
                walk(n.right)
        walk(self.root)
        return out

    def height(self):
        def h(n):
            return 0 if n is None else 1 + max(h(n.left), h(n.right))
        return h(self.root)


if __name__ == "__main__":
    t = BST()
    for k in [50, 30, 70, 20, 40, 60, 80]:
        t.insert(k)
    print("inorder:", t.inorder(), " preorder:", t.preorder(), " height:", t.height())
    t.delete(30)
    print("after delete(30):", t.inorder())
    skewed = BST()
    for k in range(1, 11):
        skewed.insert(k)
    print("height after inserting 1..10 in order:", skewed.height(), "(a sad, skewed tree)")
