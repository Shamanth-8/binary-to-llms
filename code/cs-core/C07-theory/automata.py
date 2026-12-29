"""Finite automata: a DFA, an NFA (with epsilon moves) and the subset construction.

Run:  python3 automata.py
"""

EPS = ""  # we write an epsilon move as a move on the empty string


class DFA:
    def __init__(self, states, alphabet, delta, start, accept):
        self.states = set(states)
        self.alphabet = set(alphabet)
        self.delta = delta            # dict: (state, symbol) -> state
        self.start = start
        self.accept = set(accept)

    def accepts(self, word, trace=False):
        state = self.start
        for ch in word:
            if ch not in self.alphabet:
                return False
            nxt = self.delta[(state, ch)]
            if trace:
                print(f"  {state} --{ch}--> {nxt}")
            state = nxt
        return state in self.accept


class NFA:
    def __init__(self, states, alphabet, delta, start, accept):
        self.states = set(states)
        self.alphabet = set(alphabet)
        self.delta = delta            # dict: (state, symbol or EPS) -> set of states
        self.start = start
        self.accept = set(accept)

    def eps_closure(self, states):
        """Every state reachable using only epsilon moves."""
        stack, seen = list(states), set(states)
        while stack:
            s = stack.pop()
            for t in self.delta.get((s, EPS), set()):
                if t not in seen:
                    seen.add(t)
                    stack.append(t)
        return frozenset(seen)

    def step(self, states, ch):
        moved = set()
        for s in states:
            moved |= self.delta.get((s, ch), set())
        return self.eps_closure(moved)

    def accepts(self, word):
        current = self.eps_closure({self.start})   # the set of states we could be in
        for ch in word:
            current = self.step(current, ch)
            if not current:
                return False
        return bool(current & self.accept)


def nfa_to_dfa(nfa):
    """Subset construction: each DFA state is a SET of NFA states."""
    start = nfa.eps_closure({nfa.start})
    delta, todo, seen = {}, [start], {start}
    while todo:
        S = todo.pop()
        for ch in nfa.alphabet:
            T = nfa.step(S, ch)
            delta[(S, ch)] = T
            if T not in seen:
                seen.add(T)
                todo.append(T)
    accept = {S for S in seen if S & nfa.accept}
    return DFA(seen, nfa.alphabet, delta, start, accept)


# Example 1: binary numbers divisible by 3. The state is "value so far mod 3".
div3 = DFA(
    states={0, 1, 2},
    alphabet={"0", "1"},
    delta={(r, b): (2 * r + int(b)) % 3 for r in range(3) for b in "01"},
    start=0,
    accept={0},
)

# Example 2: NFA for binary strings that end in "01". It "guesses" where the end starts.
ends01 = NFA(
    states={"a", "b", "c"},
    alphabet={"0", "1"},
    delta={("a", "0"): {"a", "b"}, ("a", "1"): {"a"}, ("b", "1"): {"c"}},
    start="a",
    accept={"c"},
)

if __name__ == "__main__":
    for n in [0, 3, 5, 6, 9, 10, 12]:
        w = format(n, "b")
        print(f"{n:>3} = {w:>5}  divisible by 3? {div3.accepts(w)}")
    print("trace of 110 (six):")
    div3.accepts("110", trace=True)
    for w in ["01", "1101", "0110", "001"]:
        print(f"ends in 01? {w!r:8} NFA={ends01.accepts(w)}")
    d = nfa_to_dfa(ends01)
    print("subset construction gave a DFA with", len(d.states), "states")
