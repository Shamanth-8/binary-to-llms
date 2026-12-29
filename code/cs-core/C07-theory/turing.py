"""A small Turing machine simulator.

A machine is a table: (state, symbol read) -> (symbol to write, move L/R/S, next state).
The tape is a dict from position to symbol, so it is unbounded in both directions.

Run:  python3 turing.py
"""
BLANK = "_"


def run_tm(rules, tape_str, start="start", halt=("halt", "accept", "reject"),
           max_steps=10_000, show=False):
    tape = {i: ch for i, ch in enumerate(tape_str)}
    head, state, steps = 0, start, 0
    while state not in halt:
        if steps >= max_steps:
            return "no answer yet (step budget used up)", tape_to_str(tape), steps
        sym = tape.get(head, BLANK)
        if (state, sym) not in rules:
            state = "reject"           # no rule means: stop and reject
            break
        write, move, state = rules[(state, sym)]
        tape[head] = write
        head += {"L": -1, "R": 1, "S": 0}[move]
        steps += 1
        if show:
            print(f"{steps:3} {state:8} {render(tape, head)}")
    return state, tape_to_str(tape), steps


def tape_to_str(tape):
    cells = [i for i, ch in tape.items() if ch != BLANK]
    if not cells:
        return ""
    return "".join(tape.get(i, BLANK) for i in range(min(cells), max(cells) + 1))


def render(tape, head):
    lo, hi = min(list(tape) + [head]), max(list(tape) + [head])
    return "".join(f"[{tape.get(i, BLANK)}]" if i == head else tape.get(i, BLANK)
                   for i in range(lo, hi + 1))


# Machine 1: add one to a binary number.
# Walk right to the end, then go left turning 1s into 0s until we can turn a 0 (or blank) into 1.
INCREMENT = {
    ("start", "0"): ("0", "R", "start"),
    ("start", "1"): ("1", "R", "start"),
    ("start", BLANK): (BLANK, "L", "carry"),
    ("carry", "1"): ("0", "L", "carry"),
    ("carry", "0"): ("1", "S", "halt"),
    ("carry", BLANK): ("1", "S", "halt"),
}

# Machine 2: decide the language a^n b^n c^n (n >= 1), which NO pushdown automaton can.
# Repeatedly cross off one a (as X), one b (as Y) and one c (as Z).
ABC = {
    ("start", "a"): ("X", "R", "findb"),
    ("start", "Y"): ("Y", "R", "check"),
    ("findb", "a"): ("a", "R", "findb"),
    ("findb", "Y"): ("Y", "R", "findb"),
    ("findb", "b"): ("Y", "R", "findc"),
    ("findc", "b"): ("b", "R", "findc"),
    ("findc", "Z"): ("Z", "R", "findc"),
    ("findc", "c"): ("Z", "L", "back"),
    ("back", "a"): ("a", "L", "back"),
    ("back", "b"): ("b", "L", "back"),
    ("back", "Y"): ("Y", "L", "back"),
    ("back", "Z"): ("Z", "L", "back"),
    ("back", "X"): ("X", "R", "start"),
    ("check", "Y"): ("Y", "R", "check"),
    ("check", "Z"): ("Z", "R", "check"),
    ("check", BLANK): (BLANK, "S", "accept"),
}

# Machine 3: a machine that never halts (it runs right forever).
FOREVER = {("start", BLANK): (BLANK, "R", "start")}

if __name__ == "__main__":
    print("increment 1011 (eleven):")
    print(run_tm(INCREMENT, "1011", show=True))
    for w in ["abc", "aabbcc", "aabbc", "abcabc", "aaabbbccc"]:
        print(f"a^n b^n c^n {w:10} -> {run_tm(ABC, w)[0]}")
    print("forever:", run_tm(FOREVER, "", max_steps=1000)[0])
