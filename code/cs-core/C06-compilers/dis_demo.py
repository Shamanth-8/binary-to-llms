"""dis_demo.py: look at the bytecode CPython itself makes, with the dis module.

Run: python3 dis_demo.py
The exact opcodes change between Python versions (3.11 renamed many, 3.12 and 3.13
changed more), so your listing may differ from the lesson. The idea does not change.
"""
import dis
import sys

def area(r):
    return 3.14159 * r ** 2

def seconds():
    return 60 * 60 * 24          # CPython folds this to 86400 at compile time too

print("Python", sys.version.split()[0])
print("\n== area(r) ==")
dis.dis(area)
print("\n== seconds() ==")
dis.dis(seconds)
print("\nconstants stored in seconds():", seconds.__code__.co_consts)
print("raw bytecode bytes of area():", area.__code__.co_code.hex(" ")[:60], "...")
