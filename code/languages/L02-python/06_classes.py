"""06_classes.py : classes, dunder methods, properties, dataclasses, protocols."""
from __future__ import annotations

from dataclasses import dataclass, field
from functools import total_ordering
from typing import Protocol


# 1. A class with dunder ("double underscore") methods that plug into Python syntax
@total_ordering
class Money:
    def __init__(self, paise: int):
        self.paise = paise

    def __repr__(self) -> str:                  # for developers: repr(m), the REPL
        return f"Money({self.paise})"

    def __str__(self) -> str:                   # for users: print(m), str(m)
        return f"Rs {self.paise // 100}.{self.paise % 100:02d}"

    def __add__(self, other: Money) -> Money:   # m1 + m2
        return Money(self.paise + other.paise)

    def __mul__(self, k: int) -> Money:         # m * 3
        return Money(self.paise * k)

    def __eq__(self, other: object) -> bool:    # m1 == m2
        return isinstance(other, Money) and self.paise == other.paise

    def __lt__(self, other: Money) -> bool:     # m1 < m2 (total_ordering fills in <=, >, >=)
        return self.paise < other.paise

    def __hash__(self) -> int:                  # needed to put it in a set or use as dict key
        return hash(self.paise)

    def __bool__(self) -> bool:                 # if m: ...
        return self.paise != 0


a, b = Money(25050), Money(1000)
print(repr(a), "|", a, "|", a + b, "|", b * 3, "|", a > b, "|", sorted([a, b]), "|", bool(Money(0)))


# 2. A container class: __len__, __getitem__, __contains__, __iter__
class Playlist:
    def __init__(self, *songs: str):
        self._songs = list(songs)
    def __len__(self) -> int:
        return len(self._songs)
    def __getitem__(self, i):                   # p[0], p[1:3], and makes for-loops work
        return self._songs[i]
    def __contains__(self, song: str) -> bool:  # "x" in p
        return song in self._songs

p = Playlist("Song A", "Song B", "Song C")
print(len(p), p[0], p[1:], "Song B" in p, [s.lower() for s in p])


# 3. Properties: attribute syntax with checks behind it
class Student:
    def __init__(self, name: str, cgpa: float):
        self.name = name
        self.cgpa = cgpa                        # goes through the setter below

    @property
    def cgpa(self) -> float:
        return self._cgpa

    @cgpa.setter
    def cgpa(self, value: float) -> None:
        if not 0 <= value <= 10:
            raise ValueError("cgpa must be between 0 and 10")
        self._cgpa = value

s = Student("Sham", 7.6)
try:
    s.cgpa = 11
except ValueError as e:
    print("property refused:", e)


# 4. Inheritance and super()
class Animal:
    def __init__(self, name: str):
        self.name = name
    def speak(self) -> str:
        return "..."

class Dog(Animal):
    def __init__(self, name: str, breed: str):
        super().__init__(name)
        self.breed = breed
    def speak(self) -> str:
        return "Woof"

print([f"{x.name}: {x.speak()}" for x in (Animal("Generic"), Dog("Bruno", "Indie"))])
print("Dog MRO:", [k.__name__ for k in Dog.__mro__])


# 5. dataclasses write __init__, __repr__ and __eq__ for you
@dataclass(order=True)
class Expense:
    amount: float
    category: str
    note: str = ""
    tags: list[str] = field(default_factory=list)   # never a bare [] default

e1 = Expense(250.0, "food", "dosa")
e2 = Expense(250.0, "food", "dosa")
print(e1, "| equal:", e1 == e2, "| sorted:", sorted([Expense(900, "rent"), e1])[0].category)

@dataclass(frozen=True, slots=True)
class Point:
    x: float
    y: float

pt = Point(1, 2)
try:
    pt.x = 5   # type: ignore[misc]
except AttributeError as err:
    print("frozen dataclass refused change:", type(err).__name__)


# 6. Protocols: "duck typing" that a type checker understands
class Shape(Protocol):
    def area(self) -> float: ...

@dataclass
class Square:
    side: float
    def area(self) -> float:
        return self.side ** 2

@dataclass
class Circle:
    r: float
    def area(self) -> float:
        return 3.14159 * self.r ** 2

def total_area(shapes: list[Shape]) -> float:
    return sum(s.area() for s in shapes)

print("total area:", round(total_area([Square(2), Circle(1)]), 3))
