"""calc_optimize.py: an optimization pass, constant folding.

Any sub-tree made only of numbers is computed once, at compile time:
    BinOp('*', Num(60), Num(60))  ->  Num(3600)
It also applies two safe identities: x + 0 -> x, x * 1 -> x.
A real compiler runs dozens of passes like this one.
"""
from calc_ast import BinOp, Call, ExprStmt, Let, Num, Print, Program, UnaryOp
from calc_interp import binop, call
from calc_lexer import CalcError


def fold(node):
    if isinstance(node, UnaryOp):
        inner = fold(node.operand)
        return Num(-inner.value) if isinstance(inner, Num) else UnaryOp("-", inner)
    if isinstance(node, BinOp):
        left, right = fold(node.left), fold(node.right)
        if isinstance(left, Num) and isinstance(right, Num):
            try:
                return Num(binop(node.op, left.value, right.value, node.line))
            except CalcError:
                pass                                 # leave 1/0 alone; it fails at run time
        if node.op == "+" and isinstance(right, Num) and right.value == 0:
            return left
        if node.op == "*" and isinstance(right, Num) and right.value == 1:
            return left
        return BinOp(node.op, left, right, node.line)
    if isinstance(node, Call):
        args = [fold(a) for a in node.args]
        if all(isinstance(a, Num) for a in args):
            try:
                return Num(call(node.func, [a.value for a in args], node.line))
            except CalcError:
                pass
        return Call(node.func, args, node.line)
    return node                                      # Num and Var stay as they are


def optimize(program: Program) -> Program:
    out = []
    for s in program.statements:
        if isinstance(s, Let):
            out.append(Let(s.name, fold(s.value)))
        elif isinstance(s, Print):
            out.append(Print(fold(s.value)))
        else:
            out.append(ExprStmt(fold(s.value)))
    return Program(out)
