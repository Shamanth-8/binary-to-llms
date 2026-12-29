"""calc_vm.py: stage 4, the virtual machine that runs the bytecode.

A loop with a program counter (pc) and a stack, just like a real CPU's
fetch-decode-execute cycle, and like CPython's own evaluation loop.
"""
from calc_compiler import Code
from calc_interp import binop, call, fmt
from calc_lexer import CalcError

BIN = {"ADD": "+", "SUB": "-", "MUL": "*", "DIV": "/", "MOD": "%", "POW": "^"}


def execute(code: Code, env: dict | None = None, out=print, trace: bool = False) -> float | None:
    env = {} if env is None else env
    stack: list[float] = []
    pc, result = 0, None
    while True:
        op, arg, line = code.instructions[pc]        # fetch
        pc += 1
        if trace:
            print(f"  {pc - 1:3}  {op:<11} stack before: {[fmt(x) for x in stack]}")
        if op == "PUSH_CONST":                       # decode + execute
            stack.append(code.constants[arg])
        elif op == "LOAD":
            name = code.names[arg]
            if name not in env:
                raise CalcError(f"line {line}: undefined variable {name!r}")
            stack.append(env[name])
        elif op == "STORE":
            env[code.names[arg]] = stack.pop()
        elif op in BIN:
            b, a = stack.pop(), stack.pop()          # right operand is on top
            stack.append(binop(BIN[op], a, b, line))
        elif op == "NEG":
            stack.append(-stack.pop())
        elif op == "CALL":
            idx, n = arg
            args = [stack.pop() for _ in range(n)][::-1]
            stack.append(call(code.names[idx], args, line))
        elif op == "PRINT":
            out(fmt(stack.pop()))
        elif op == "RESULT":
            result = stack.pop()
        elif op == "HALT":
            return result
        else:
            raise CalcError(f"bad opcode {op}")
