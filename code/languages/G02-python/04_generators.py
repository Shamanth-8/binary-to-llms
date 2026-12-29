"""04_generators.py : the iterator protocol, generators, comprehensions."""
import itertools
import sys

# 1. The iterator protocol: iter() gives an iterator, next() pulls items until StopIteration
it = iter([10, 20, 30])
print(next(it), next(it), next(it))
try:
    next(it)
except StopIteration:
    print("StopIteration: the for loop catches this for you")

# 2. A class-based iterator
class Countdown:
    def __init__(self, start):
        self.current = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        self.current -= 1
        return self.current + 1

print("class:", list(Countdown(5)))

# 3. The same thing as a generator: yield pauses the function and keeps its state
def countdown(start):
    while start > 0:
        yield start
        start -= 1

print("generator:", list(countdown(5)))

# 4. Generators are lazy: they make values only when asked
def naturals():
    n = 1
    while True:              # infinite, but fine, because nothing runs until next()
        yield n
        n += 1

evens_squared = (n * n for n in naturals() if n % 2 == 0)   # generator expression
print("first 5 even squares:", list(itertools.islice(evens_squared, 5)))

# 5. Memory: a list holds everything, a generator holds one item at a time
as_list = [x * 2 for x in range(1_000_000)]
as_gen = (x * 2 for x in range(1_000_000))
print(f"list: {sys.getsizeof(as_list):,} bytes, generator: {sys.getsizeof(as_gen)} bytes")
print("same sum:", sum(as_list) == sum(as_gen))

# 6. A pipeline of generators, like Unix pipes
lines = ["INFO start", "ERROR disk full", "INFO ok", "ERROR timeout", "WARN slow"]
def only(level, src):
    for line in src:
        if line.startswith(level):
            yield line
def message(src):
    for line in src:
        yield line.split(" ", 1)[1]
print("errors:", list(message(only("ERROR", lines))))

# 7. yield from delegates to another iterable
def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item
print("flatten:", list(flatten([1, [2, [3, 4]], 5])))

# 8. Comprehensions: list, dict, set
marks = {"Asha": 88, "Ravi": 74, "Meera": 95, "Kiran": 58}
passed = [name for name, m in marks.items() if m >= 60]
grades = {name: ("A" if m >= 80 else "B") for name, m in marks.items()}
first_letters = {name[0] for name in marks}
print(passed, grades, sorted(first_letters))
