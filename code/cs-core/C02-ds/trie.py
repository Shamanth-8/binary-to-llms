"""CS Core 2, section 9: a trie (prefix tree) for autocomplete."""


class TrieNode:
    __slots__ = ("children", "end")

    def __init__(self):
        self.children = {}      # char -> TrieNode
        self.end = False        # does a word end here?


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):     # O(length of word)
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.end = True

    def _walk(self, prefix):
        node = self.root
        for ch in prefix:
            node = node.children.get(ch)
            if node is None:
                return None
        return node

    def contains(self, word):
        node = self._walk(word)
        return node is not None and node.end

    def starts_with(self, prefix):
        """All stored words beginning with prefix, in sorted order."""
        node = self._walk(prefix)
        out = []

        def collect(n, path):
            if n.end:
                out.append(path)
            for ch in sorted(n.children):
                collect(n.children[ch], path + ch)
        if node:
            collect(node, prefix)
        return out


if __name__ == "__main__":
    t = Trie()
    for w in ["car", "card", "care", "cart", "cat", "dog"]:
        t.insert(w)
    print("starts_with('car'):", t.starts_with("car"))
    print("contains('ca'):", t.contains("ca"), " contains('cat'):", t.contains("cat"))
