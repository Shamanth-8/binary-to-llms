"""calc_interp.py: stage 3a, a tree-walking interpreter.

Walks the AST and computes values directly. Simple, and how many languages start.
"""
import math

from calc_ast import BinOp, Call, ExprStmt, Let, Num, Print, Program, UnaryOp, Var
from calc_lexer import CalcError

BUILTINS = {"sqrt": (1, math.sqrt), "abs": (1, abs), "min": (2, min), "max": (2, max)}


def binop(op: str, a: float, b: float, line: int) -> float:
    if op == "+": return a + b
    if op == "-": return a - b
    if op == "*": return a * b
    if op in "/%" and b == 0:
        raise CalcError(f"line {line}: division by zero")
    if op == "/": return a / b
    if op == "%": return math.fmod(a, b)
    if op == "^": return a ** b
    raise CalcError(f"unknown operator {op}")


def call(name: str, args: list, line: int) -> float:
    if name not in BUILTINS:
        raise CalcError(f"line {line}: unknown function {name!r}")
    arity, fn = BUILTINS[name]
    if len(args) != arity:
        raise CalcError(f"line {line}: {name} takes {arity} argument(s), got {len(args)}")
    if name == "sqrt" and args[0] < 0:
        raise CalcError(f"line {line}: sqrt of a negative number")
    return float(fn(*args))


def evaluate(node, env: dict) -> float:
    if isinstance(node, Num):
        return node.value
    if isinstance(node, Var):
        if node.name not in env:
            raise CalcError(f"line {node.line}: undefined variable {node.name!r}")
        return env[node.name]
    if isinstance(node, UnaryOp):
        return -evaluate(node.operand, env)
    if isinstance(node, BinOp):                   # evaluate children first, then combine
        return binop(node.op, evaluate(node.left, env), evaluate(node.right, env), node.line)
    if isinstance(node, Call):
        return call(node.func, [evaluate(a, env) for a in node.args], node.line)
    raise TypeError(node)


def run(program: Program, env: dict | None = None, out=print) -> float | None:
    """Run every statement. Returns the value of the last bare expression, if any."""
    env = {} if env is None else env
    last = None
    for stmt in program.statements:
        if isinstance(stmt, Let):
            env[stmt.name] = evaluate(stmt.value, env)
        elif isinstance(stmt, Print):
            out(fmt(evaluate(stmt.value, env)))
        elif isinstance(stmt, ExprStmt):
            last = evaluate(stmt.value, env)
    return last


def fmt(x: float) -> str:
    return str(int(x)) if x == int(x) and abs(x) < 1e15 else f"{x:.10g}"
