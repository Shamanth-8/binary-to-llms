"""03_functions.py : first-class functions, closures, decorators."""
import functools
import time

# 1. Functions are objects: store them, pass them, return them
def shout(text):
    return text.upper() + "!"

def apply(fn, value):
    return fn(value)

print(apply(shout, "namaskara"))
print(sorted(["banana", "Kiwi", "apple"], key=str.lower))

# 2. *args and **kwargs, keyword-only and positional-only parameters
def describe(name, /, *langs, level="beginner", **extra):
    return f"{name}: {langs} level={level} extra={extra}"

print(describe("Sham", "Python", "SQL", level="advanced", city="Bangalore"))

# 3. A closure remembers variables from the function that made it
def make_counter():
    count = 0
    def counter():
        nonlocal count          # without this, count += 1 would make a new local
        count += 1
        return count
    return counter

c1 = make_counter()
c2 = make_counter()
print("c1:", c1(), c1(), c1(), "| c2:", c2())

def make_multiplier(k):
    return lambda x: x * k

double, triple = make_multiplier(2), make_multiplier(3)
print("double(7) =", double(7), "triple(7) =", triple(7))

# 4. A decorator is a function that takes a function and returns a new one
def timed(fn):
    @functools.wraps(fn)        # keep the original name and docstring
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        ms = (time.perf_counter() - start) * 1000
        print(f"  {fn.__name__} took {ms:.2f} ms")
        return result
    return wrapper

@timed                          # same as: slow_sum = timed(slow_sum)
def slow_sum(n):
    """Add 0..n-1 with a loop."""
    return sum(range(n))

print("slow_sum ->", slow_sum(1_000_000), "| name kept:", slow_sum.__name__)

# 5. A decorator that takes arguments has one more layer
def retry(times):
    def decorator(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return fn(*args, **kwargs)
                except ValueError as e:
                    print(f"  attempt {attempt} failed: {e}")
            raise RuntimeError(f"gave up after {times} attempts")
        return wrapper
    return decorator

calls = {"n": 0}

@retry(times=3)
def flaky():
    calls["n"] += 1
    if calls["n"] < 3:
        raise ValueError("server busy")
    return "ok on try 3"

print(flaky())

# 6. functools.lru_cache: memoisation as a decorator
@functools.lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print("fib(80) =", fib(80), fib.cache_info())
