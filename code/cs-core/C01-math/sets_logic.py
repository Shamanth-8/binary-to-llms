"""CS Core 1, sections 1 and 2: sets, logic and truth tables."""
from itertools import product

# ---------- Sets ----------
A = {1, 2, 3, 4}
B = {3, 4, 5}


def set_demo():
    return {
        "union": A | B,            # in A or B (or both)
        "intersection": A & B,     # in both
        "difference": A - B,       # in A but not B
        "symmetric": A ^ B,        # in exactly one
        "subset": {3, 4} <= A,     # is {3, 4} inside A?
    }


def power_set(s):
    """All subsets of s. A set of n items has 2**n subsets."""
    items = list(s)
    result = []
    for mask in range(2 ** len(items)):          # each bit says "take it or not"
        result.append({items[i] for i in range(len(items)) if mask >> i & 1})
    return result


# ---------- Logic ----------
def implies(p, q):
    """p -> q is only False when p is True and q is False."""
    return (not p) or q


def truth_table(expr, names):
    """Return rows of (values..., result) for every True/False combination."""
    return [(*v, expr(*v)) for v in product([False, True], repeat=len(names))]


def print_table(expr, names, title):
    print(title)
    print(" ".join(f"{n:>5}" for n in names), "| result")
    for row in truth_table(expr, names):
        print(" ".join(f"{str(v):>5}" for v in row[:-1]), "|", row[-1])
    print()


def is_tautology(expr, n):
    """True if expr is True for every input (always true)."""
    return all(expr(*vals) for vals in product([False, True], repeat=n))


def equivalent(f, g, n):
    """Two formulas are equivalent if they agree on every row."""
    return all(f(*v) == g(*v) for v in product([False, True], repeat=n))


if __name__ == "__main__":
    for k, v in set_demo().items():
        print(f"{k:>12}: {v}")
    print("power set of {a, b, c}:", power_set(["a", "b", "c"]))
    print()
    print_table(implies, ["p", "q"], "p -> q")
    # De Morgan: not (p and q)  ==  (not p) or (not q)
    print("De Morgan holds:",
          equivalent(lambda p, q: not (p and q),
                     lambda p, q: (not p) or (not q), 2))
    # Contrapositive: (p -> q) == (not q -> not p)
    print("Contrapositive holds:",
          equivalent(implies, lambda p, q: implies(not q, not p), 2))
    # Converse is NOT equivalent: (p -> q) vs (q -> p)
    print("Converse equivalent?",
          equivalent(implies, lambda p, q: implies(q, p), 2))
