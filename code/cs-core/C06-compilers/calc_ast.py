"""calc_ast.py: the abstract syntax tree (AST) node types.

The parser builds a tree out of these. "2 + 3 * x" becomes
    BinOp('+', Num(2), BinOp('*', Num(3), Var('x')))
"""
from dataclasses import dataclass


@dataclass
class Num:
    value: float

@dataclass
class Var:
    name: str
    line: int

@dataclass
class UnaryOp:
    op: str            # only '-'
    operand: object

@dataclass
class BinOp:
    op: str            # + - * / % ^
    left: object
    right: object
    line: int = 0

@dataclass
class Call:
    func: str          # a built-in: sqrt, abs, min, max
    args: list
    line: int

@dataclass
class Let:
    name: str
    value: object

@dataclass
class Print:
    value: object

@dataclass
class ExprStmt:        # a bare expression; the REPL shows its value
    value: object

@dataclass
class Program:
    statements: list


def show(node, indent: int = 0) -> str:
    """Pretty-print a tree, one node per line."""
    pad = "  " * indent
    if isinstance(node, Program):
        return "\n".join(show(s, indent) for s in node.statements)
    if isinstance(node, Num):
        return f"{pad}Num {node.value:g}"
    if isinstance(node, Var):
        return f"{pad}Var {node.name}"
    if isinstance(node, UnaryOp):
        return f"{pad}Neg\n{show(node.operand, indent + 1)}"
    if isinstance(node, BinOp):
        return f"{pad}BinOp {node.op}\n{show(node.left, indent + 1)}\n{show(node.right, indent + 1)}"
    if isinstance(node, Call):
        return f"{pad}Call {node.func}\n" + "\n".join(show(a, indent + 1) for a in node.args)
    if isinstance(node, Let):
        return f"{pad}Let {node.name}\n{show(node.value, indent + 1)}"
    if isinstance(node, Print):
        return f"{pad}Print\n{show(node.value, indent + 1)}"
    if isinstance(node, ExprStmt):
        return f"{pad}Expr\n{show(node.value, indent + 1)}"
    raise TypeError(node)
