"""09_call_c.py : drop to C for a hot loop, and call it with ctypes (standard library).

Build the C library first:
    gcc -O2 -shared -fPIC fastsum.c -o libfastsum.so
"""
import ctypes
import pathlib
import sys
import time

HERE = pathlib.Path(__file__).resolve().parent
LIB = HERE / ("libfastsum.dylib" if sys.platform == "darwin" else "libfastsum.so")


def cpu_task(n: int) -> int:
    total = 0
    for i in range(n):
        total += i * i % 7
    return total


if not LIB.exists():
    sys.exit(f"Build the library first: gcc -O2 -shared -fPIC fastsum.c -o {LIB.name}")

lib = ctypes.CDLL(str(LIB))
lib.cpu_task.argtypes = [ctypes.c_int64]     # tell ctypes the C types, or it guesses int
lib.cpu_task.restype = ctypes.c_int64

n = 10_000_000
t0 = time.perf_counter(); py = cpu_task(n); t1 = time.perf_counter()
c = lib.cpu_task(n); t2 = time.perf_counter()
print(f"Python: {py}  in {t1 - t0:.3f} s")
print(f"C:      {c}  in {t2 - t1:.3f} s")
print(f"same answer: {py == c}, C was about {(t1 - t0) / max(t2 - t1, 1e-9):.0f}x faster")
