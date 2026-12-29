"""calc_compiler.py: stage 3b, compile the AST to bytecode for a stack machine.

Each instruction is (opcode, argument). The machine has a stack of numbers:
  PUSH_CONST i   push constants[i]
  LOAD i         push the value of variable names[i]
  STORE i        pop a value into variable names[i]
  ADD SUB MUL DIV MOD POW   pop b, pop a, push (a op b)
  NEG            pop a, push -a
  CALL i n       pop n arguments, call builtin names[i], push the result
  PRINT          pop and print
  RESULT         pop and remember as the program's result (bare expressions)
  HALT           stop
Expressions compile in post-order: children first, then the operator.
That is exactly reverse Polish notation: 2 + 3 * 4  ->  2 3 4 * +
"""
from dataclasses import dataclass, field

from calc_ast import BinOp, Call, ExprStmt, Let, Num, Print, Program, UnaryOp, Var

OPS = {"+": "ADD", "-": "SUB", "*": "MUL", "/": "DIV", "%": "MOD", "^": "POW"}


@dataclass
class Code:
    instructions: list = field(default_factory=list)   # [(op, arg, line)]
    constants: list = field(default_factory=list)
    names: list = field(default_factory=list)

    def const(self, value: float) -> int:
        if value not in self.constants:
            self.constants.append(value)
        return self.constants.index(value)

    def name(self, n: str) -> int:
        if n not in self.names:
            self.names.append(n)
        return self.names.index(n)

    def emit(self, op: str, arg=None, line: int = 0) -> None:
        self.instructions.append((op, arg, line))

    def listing(self) -> str:
        rows = []
        for i, (op, arg, _) in enumerate(self.instructions):
            note = ""
            if op == "PUSH_CONST":
                note = f"({self.constants[arg]:g})"
            elif op in ("LOAD", "STORE"):
                note = f"({self.names[arg]})"
            elif op == "CALL":
                note = f"({self.names[arg[0]]}, {arg[1]} args)"
            shown = "" if arg is None else (arg[0] if isinstance(arg, tuple) else arg)
            rows.append(f"{i:4}  {op:<11}{shown!s:<4}{note}")
        return "\n".join(rows)


def compile_expr(node, code: Code) -> None:
    if isinstance(node, Num):
        code.emit("PUSH_CONST", code.const(node.value))
    elif isinstance(node, Var):
        code.emit("LOAD", code.name(node.name), node.line)
    elif isinstance(node, UnaryOp):
        compile_expr(node.operand, code)
        code.emit("NEG")
    elif isinstance(node, BinOp):
        compile_expr(node.left, code)                 # post-order walk
        compile_expr(node.right, code)
        code.emit(OPS[node.op], None, node.line)
    elif isinstance(node, Call):
        for a in node.args:
            compile_expr(a, code)
        code.emit("CALL", (code.name(node.func), len(node.args)), node.line)
    else:
        raise TypeError(node)


def compile_program(program: Program) -> Code:
    code = Code()
    for s in program.statements:
        compile_expr(s.value, code)
        if isinstance(s, Let):
            code.emit("STORE", code.name(s.name))
        elif isinstance(s, Print):
            code.emit("PRINT")
        elif isinstance(s, ExprStmt):
            code.emit("RESULT")
    code.emit("HALT")
    return code
