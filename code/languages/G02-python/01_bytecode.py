"""01_bytecode.py : see the bytecode CPython runs for a tiny function."""
import dis
import sys


def add_tax(price, rate=0.18):
    total = price * (1 + rate)
    return round(total, 2)


print("Python", sys.version.split()[0])
print("add_tax(100) =", add_tax(100))
print("\nBytecode for add_tax:")
dis.dis(add_tax)

# The compiled code object holds the bytecode and its constants
code = add_tax.__code__
print("\nco_varnames:", code.co_varnames)
print("co_consts:  ", code.co_consts)
print("raw bytes:  ", len(code.co_code), "bytes of bytecode")
