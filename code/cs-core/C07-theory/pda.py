"""Pushdown automata: a finite automaton plus a stack.

We simulate a (possibly non-deterministic) PDA by exploring every
configuration (state, position, stack) breadth first.

Run:  python3 pda.py
"""
from collections import deque

EPS = ""


def pda_accepts(word, delta, start, accept, start_stack="$", max_configs=100_000):
    """delta: dict (state, input symbol or EPS, top of stack) -> list of (new state, push string).
    The push string replaces the popped top; its first character becomes the new top.
    Accept when all input is read and we are in an accept state."""
    queue = deque([(start, 0, start_stack)])
    seen = set()
    while queue:
        if len(seen) > max_configs:
            raise RuntimeError("too many configurations")
        config = queue.popleft()
        if config in seen:
            continue
        seen.add(config)
        state, i, stack = config
        if i == len(word) and state in accept:
            return True
        top, rest = (stack[0], stack[1:]) if stack else (None, "")
        moves = []
        if i < len(word):
            moves += [(m, 1) for m in delta.get((state, word[i], top), [])]
        moves += [(m, 0) for m in delta.get((state, EPS, top), [])]
        for (new_state, push), used in moves:
            queue.append((new_state, i + used, push + rest))
    return False


# a^n b^n  (n >= 0): push an X for every a, pop one for every b.
ANBN = {
    ("p", "a", "$"): [("p", "X$")],
    ("p", "a", "X"): [("p", "XX")],
    ("p", EPS, "$"): [("done", "$")],
    ("p", "b", "X"): [("q", "")],
    ("q", "b", "X"): [("q", "")],
    ("q", EPS, "$"): [("done", "$")],
}

# Balanced brackets over ( ) [ ]
BRACKETS = {}
for top in ["$", "(", "["]:
    BRACKETS[("s", "(", top)] = [("s", "(" + top)]
    BRACKETS[("s", "[", top)] = [("s", "[" + top)]
BRACKETS[("s", ")", "(")] = [("s", "")]
BRACKETS[("s", "]", "[")] = [("s", "")]
BRACKETS[("s", EPS, "$")] = [("ok", "$")]

# Even-length palindromes over {a, b}: needs NON-determinism (guess the middle).
PAL = {}
for top in ["$", "a", "b"]:
    for c in "ab":
        PAL[("push", c, top)] = [("push", c + top)]
    PAL[("push", EPS, top)] = [("pop", top)]          # guess: we are at the middle
PAL[("pop", "a", "a")] = [("pop", "")]
PAL[("pop", "b", "b")] = [("pop", "")]
PAL[("pop", EPS, "$")] = [("ok", "$")]


def anbn(w):
    return pda_accepts(w, ANBN, "p", {"done"})


def balanced(w):
    return pda_accepts(w, BRACKETS, "s", {"ok"})


def even_palindrome(w):
    return pda_accepts(w, PAL, "push", {"ok"})


if __name__ == "__main__":
    for w in ["", "ab", "aabb", "aaabbb", "aab", "abab"]:
        print(f"a^n b^n   {w!r:10} {anbn(w)}")
    for w in ["([])", "([)]", "(()[()])", "(("]:
        print(f"balanced  {w!r:10} {balanced(w)}")
    for w in ["abba", "abab", "aabbaa", ""]:
        print(f"even pal  {w!r:10} {even_palindrome(w)}")
