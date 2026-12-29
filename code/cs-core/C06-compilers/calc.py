"""calc.py: the driver. Runs a calc program through every stage.

Usage:
  python3 calc.py example.calc                 run with the tree-walking interpreter
  python3 calc.py example.calc --vm            compile to bytecode and run on the VM
  python3 calc.py example.calc --vm -O         same, after constant folding
  python3 calc.py example.calc --show          print tokens, AST and bytecode, then run
  python3 calc.py -e "2 + 3 * 4" --show --trace
  python3 calc.py                              interactive REPL (type 'quit' to leave)
"""
import sys

from calc_ast import show
from calc_compiler import compile_program
from calc_interp import fmt, run
from calc_lexer import CalcError, tokenize
from calc_optimize import optimize
from calc_parser import parse
from calc_vm import execute


def run_source(src: str, use_vm: bool, opt: bool, show_all: bool, trace: bool, env: dict):
    tokens = tokenize(src)
    tree = parse(tokens)
    if opt:
        tree = optimize(tree)
    if show_all:
        print("== tokens ==\n", tokens)
        print("== AST ==\n" + show(tree))
    if use_vm or show_all or trace:
        code = compile_program(tree)
        if show_all:
            print("== bytecode ==\n" + code.listing())
            print("constants:", [fmt(c) for c in code.constants], " names:", code.names)
            print("== output ==")
        if use_vm or trace:
            return execute(code, env, trace=trace)
    return run(tree, env)


def main(argv: list[str]) -> int:
    flags = {a for a in argv if a.startswith("-") and a != "-e"}
    use_vm, opt, show_all, trace = "--vm" in flags, "-O" in flags, "--show" in flags, "--trace" in flags
    rest = [a for a in argv if not a.startswith("-") or a == "-e"]
    try:
        if rest[:1] == ["-e"]:
            value = run_source(rest[1], use_vm, opt, show_all, trace, {})
            if value is not None:
                print(fmt(value))
            return 0
        if rest:
            with open(rest[0], encoding="utf-8") as f:
                run_source(f.read(), use_vm, opt, show_all, trace, {})
            return 0
    except CalcError as e:
        print("error:", e, file=sys.stderr)
        return 1
    env: dict = {}                                    # REPL: variables live across lines
    print("calc REPL. Try: let r = 7   then   3.14159 * r ^ 2      (quit to leave)")
    while True:
        try:
            line = input("calc> ")
        except EOFError:
            break
        if line.strip() in ("quit", "exit"):
            break
        try:
            value = run_source(line, use_vm, opt, show_all, trace, env)
            if value is not None:
                print(fmt(value))
        except CalcError as e:
            print("error:", e)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
