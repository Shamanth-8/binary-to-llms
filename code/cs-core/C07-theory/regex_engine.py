"""A tiny regular expression engine: regex -> NFA (Thompson's construction) -> match.

Supports: literal characters, concatenation, | (or), * (zero or more),
+ (one or more), ? (optional) and parentheses. The whole string must match.

Run:  python3 regex_engine.py
"""
from automata import NFA, EPS


class Builder:
    def __init__(self):
        self.n = 0
        self.delta = {}

    def new_state(self):
        self.n += 1
        return self.n

    def add(self, a, ch, b):
        self.delta.setdefault((a, ch), set()).add(b)


def parse(pattern):
    """Recursive descent parser. Grammar (a context-free grammar!):
         alt    -> concat ('|' concat)*
         concat -> repeat*
         repeat -> atom ('*' | '+' | '?')*
         atom   -> char | '(' alt ')'
    Returns a small syntax tree made of tuples."""
    pos = 0

    def peek():
        return pattern[pos] if pos < len(pattern) else None

    def alt():
        nonlocal pos
        node = concat()
        while peek() == "|":
            pos += 1
            node = ("alt", node, concat())
        return node

    def concat():
        parts = []
        while peek() is not None and peek() not in "|)":
            parts.append(repeat())
        node = ("empty",)
        for p in parts:
            node = p if node == ("empty",) else ("cat", node, p)
        return node

    def repeat():
        nonlocal pos
        node = atom()
        while peek() in ("*", "+", "?"):
            node = (peek(), node)
            pos += 1
        return node

    def atom():
        nonlocal pos
        ch = peek()
        if ch == "(":
            pos += 1
            node = alt()
            if peek() != ")":
                raise ValueError("missing )")
            pos += 1
            return node
        if ch is None or ch in "*+?|)":
            raise ValueError(f"unexpected {ch!r} at {pos}")
        pos += 1
        return ("char", ch)

    tree = alt()
    if pos != len(pattern):
        raise ValueError(f"unexpected {pattern[pos]!r} at {pos}")
    return tree


def build(node, b):
    """Return (start, end) of an NFA fragment for this tree node."""
    kind = node[0]
    s, e = b.new_state(), b.new_state()
    if kind == "empty":
        b.add(s, EPS, e)
    elif kind == "char":
        b.add(s, node[1], e)
    elif kind == "cat":
        s1, e1 = build(node[1], b)
        s2, e2 = build(node[2], b)
        b.add(s, EPS, s1); b.add(e1, EPS, s2); b.add(e2, EPS, e)
    elif kind == "alt":
        for child in node[1:]:
            cs, ce = build(child, b)
            b.add(s, EPS, cs); b.add(ce, EPS, e)
    elif kind in ("*", "+", "?"):
        cs, ce = build(node[1], b)
        b.add(s, EPS, cs); b.add(ce, EPS, e)
        if kind in ("*", "?"):
            b.add(s, EPS, e)          # allow skipping
        if kind in ("*", "+"):
            b.add(ce, EPS, cs)        # allow repeating
    return s, e


def compile_regex(pattern):
    b = Builder()
    start, end = build(parse(pattern), b)
    alphabet = {ch for (_, ch) in b.delta if ch != EPS}
    return NFA(range(1, b.n + 1), alphabet, b.delta, start, {end})


def fullmatch(pattern, text):
    return compile_regex(pattern).accepts(text)


if __name__ == "__main__":
    tests = [("(a|b)*abb", "aababb"), ("(a|b)*abb", "abab"),
             ("colou?r", "color"), ("colou?r", "colour"),
             ("(0|1(01*0)*1)*", "110"), ("(0|1(01*0)*1)*", "111")]
    for p, t in tests:
        print(f"{p:18} {t:8} -> {fullmatch(p, t)}")
