"""05_context_managers.py : with-statements, __enter__/__exit__, contextlib."""
import contextlib
import os
import tempfile
import time

# 1. The everyday one: files close themselves at the end of the with-block
path = os.path.join(tempfile.mkdtemp(), "notes.txt")
with open(path, "w") as f:
    f.write("line 1\nline 2\n")
print("closed after with:", f.closed)

# 2. Writing your own with a class
class Timer:
    def __init__(self, label):
        self.label = label
    def __enter__(self):
        self.start = time.perf_counter()
        return self                         # this is what "as t" receives
    def __exit__(self, exc_type, exc, tb):
        self.ms = (time.perf_counter() - self.start) * 1000
        print(f"  [{self.label}] {self.ms:.1f} ms, error={exc_type.__name__ if exc_type else None}")
        return False                        # False: do not swallow exceptions

with Timer("sum") as t:
    total = sum(range(2_000_000))
print("total", total)

try:
    with Timer("boom"):
        1 / 0
except ZeroDivisionError:
    print("exception still reached us, and __exit__ ran first")

# 3. The quick way: a generator with @contextmanager
@contextlib.contextmanager
def working_directory(path):
    old = os.getcwd()
    os.chdir(path)
    try:
        yield path                         # the body of the with-block runs here
    finally:
        os.chdir(old)                      # always runs, even on error

with working_directory(tempfile.gettempdir()):
    print("inside:", os.getcwd() == os.path.realpath(tempfile.gettempdir()))
print("back where we started:", os.getcwd() != tempfile.gettempdir())

# 4. Handy built-ins
with contextlib.suppress(FileNotFoundError):
    os.remove("/definitely/not/here.txt")
print("suppress swallowed FileNotFoundError")
os.remove(path)
