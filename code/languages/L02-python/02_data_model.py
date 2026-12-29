"""02_data_model.py : everything is an object, names are labels, mutability."""

# 1. Everything is an object with an identity, a type and a value
for thing in [42, 3.14, "hi", [1, 2], len, int]:
    print(f"{thing!r:<30} type={type(thing).__name__:<22} id={id(thing) % 100000}")

# 2. Assignment copies the reference, not the object
a = [1, 2, 3]
b = a                       # b is a second label on the SAME list
b.append(4)
print("\na =", a, "| a is b:", a is b)

c = a.copy()                # a new list
c.append(5)
print("a =", a, "c =", c, "| a is c:", a is c)

# 3. Immutable objects: "changing" them makes a new object
s = "Sham"
old_id = id(s)
s += " Patel"
print("\nstring got a new id after += :", id(s) != old_id)

n = 10
old_id = id(n)
n += 1
print("int got a new id after += :   ", id(n) != old_id)

# 4. The classic trap: a mutable default argument is created once
def add_item_bad(item, basket=[]):
    basket.append(item)
    return basket

def add_item_good(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket

print("\nbad: ", add_item_bad("apple"), add_item_bad("mango"))
print("good:", add_item_good("apple"), add_item_good("mango"))

# 5. Functions receive references: mutating inside is visible outside, rebinding is not
def mutate(lst):
    lst.append("added")

def rebind(lst):
    lst = ["new list"]

items = ["x"]
mutate(items)
rebind(items)
print("\nafter mutate and rebind:", items)

# 6. == compares values, `is` compares identity
x = [1, 2]
y = [1, 2]
print("x == y:", x == y, "| x is y:", x is y)

# 7. Reference counting: CPython frees an object when no labels point to it
import sys
big = [0] * 1000
print("refcount of big (includes getrefcount's own argument):", sys.getrefcount(big))
