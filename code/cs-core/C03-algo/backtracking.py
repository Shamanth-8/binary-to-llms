"""CS Core 3, section 9: backtracking (choose, explore, un-choose)."""


def subsets(items):
    out, path = [], []

    def go(i):
        if i == len(items):
            out.append(list(path))
            return
        go(i + 1)                 # choice 1: leave items[i] out
        path.append(items[i])     # choice 2: take it
        go(i + 1)
        path.pop()                # un-choose
    go(0)
    return out


def permutations(items):
    out, path, used = [], [], [False] * len(items)

    def go():
        if len(path) == len(items):
            out.append(list(path))
            return
        for i, x in enumerate(items):
            if not used[i]:
                used[i] = True; path.append(x)
                go()
                used[i] = False; path.pop()
    go()
    return out


def n_queens(n):
    """Count ways to place n queens so none attack each other."""
    cols, diag1, diag2 = set(), set(), set()

    def place(row):
        if row == n:
            return 1
        count = 0
        for c in range(n):
            if c in cols or row - c in diag1 or row + c in diag2:
                continue          # prune: this square is attacked
            cols.add(c); diag1.add(row - c); diag2.add(row + c)
            count += place(row + 1)
            cols.remove(c); diag1.remove(row - c); diag2.remove(row + c)
        return count
    return place(0)


if __name__ == "__main__":
    print("subsets of [1, 2, 3]:", subsets([1, 2, 3]))
    print("permutations of 'abc':", ["".join(p) for p in permutations("abc")])
    print("8 queens solutions:", n_queens(8))
