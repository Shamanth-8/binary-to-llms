"""test_calc.py: checks every stage, and that the interpreter and the VM always agree.

Run: python3 test_calc.py
"""
import random

from calc_compiler import compile_program
from calc_interp import run
from calc_lexer import CalcError, tokenize
from calc_optimize import optimize
from calc_parser import parse
from calc_vm import execute


def both(src: str):
    tree = parse(tokenize(src))
    a = run(tree, {}, out=lambda s: None)
    b = execute(compile_program(tree), {}, out=lambda s: None)
    c = execute(compile_program(optimize(tree)), {}, out=lambda s: None)
    assert a == b == c, (src, a, b, c)
    return a

CASES = {
    "2 + 3 * 4": 14, "(2 + 3) * 4": 20, "10 - 4 - 3": 3, "100 / 10 / 5": 2,
    "-2 ^ 2": -4, "2 ^ 3 ^ 2": 512, "--5": 5, "17 % 5": 2, "sqrt(81) + 1": 10,
    "max(3, min(10, 7))": 7, "let x = 4; let y = x * x; y + 1": 17, ".5 + .25": 0.75,
}
for src, want in CASES.items():
    got = both(src)
    assert got == want, (src, got, want)
print(f"{len(CASES)} fixed cases pass (tree interpreter == VM == optimized VM)")

# Fuzz: random expressions must give the same answer through both back ends, and the same as Python
random.seed(7)
def rand_expr(depth: int) -> str:
    if depth == 0 or random.random() < 0.3:
        return str(random.randint(1, 9))
    op = random.choice("+-*")
    return f"({rand_expr(depth - 1)} {op} {rand_expr(depth - 1)})"
for _ in range(500):
    e = rand_expr(4)
    assert both(e) == eval(e), e
print("500 random expressions agree with Python's own eval")

for bad, msg in [("2 +", "expected a number"), ("let = 3", "expected NAME"), ("1 / 0", "division by zero"),
                 ("y + 1", "undefined variable"), ("2 $ 3", "unexpected character"), ("foo(1)", "unknown function"),
                 ("(1 + 2", "expected RPAREN"), ("1 2", "unexpected '2'")]:
    try:
        both(bad)
        raise AssertionError(f"{bad!r} should fail")
    except CalcError as e:
        assert msg in str(e), (bad, str(e))
print("8 error cases give the right message")

folded = optimize(parse(tokenize("let d = 60 * 60 * 24")))
assert len(compile_program(folded).instructions) == 3      # PUSH_CONST, STORE, HALT
print("constant folding: 60 * 60 * 24 compiles to a single PUSH_CONST 86400")
print("ALL TESTS PASS")
