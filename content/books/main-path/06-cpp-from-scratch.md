# Lesson M6: C++ from scratch: C with superpowers

**Era:** 1979 to today · **Time to read:** about 60 minutes, plus a couple of hours of building

## What you'll learn

- Where C++ came from and how its standards evolved from C++98 to C++23
- What C++ adds on top of C, and how to compile it
- `iostream`, `std::string`, `std::vector` and references
- Classes: constructors, destructors and **RAII**, C++'s most important idea
- Inheritance and virtual functions
- Templates, the STL containers and algorithms
- Smart pointers (`unique_ptr`, `shared_ptr`) and lambdas
- What "modern C++" style means, and where C++ is used today (including inside PyTorch)
- Build along: a shop inventory with classes, vectors and a save file

---

## 1. A short history

In 1979 **Bjarne Stroustrup**, a Danish computer scientist at Bell Labs (the same building where C was born, Lesson 5), wanted two things at once: the *speed* of C and the *organisation* of Simula, a language from Norway that had introduced classes and objects (Lesson 9). So he added classes to C and called it **"C with Classes"**.

In 1983 it was renamed **C++**. `++` is C's "add one" operator, so the name is a programmer joke: "one better than C". In **1985** it was released commercially along with Stroustrup's book *The C++ Programming Language*.

| Standard | What it brought |
|---|---|
| **C++98** | First ISO standard. The STL (Standard Template Library): `vector`, `map`, `sort` |
| C++03 | Bug fixes |
| **C++11** | The big one, so different it was called "modern C++": `auto`, range-based `for`, lambdas, smart pointers, move semantics, threads |
| C++14 | Polish: `make_unique`, generic lambdas |
| **C++17** | Structured bindings, `std::optional`, `std::filesystem`, `if constexpr` |
| **C++20** | Concepts, ranges, coroutines, modules. Another large step |
| C++23 | `std::print`, `std::expected`, more ranges |

A new standard now arrives every three years; the next one, C++26, adds **reflection** (code that can inspect its own types). All examples in this lesson use **C++17**, which every current compiler fully supports.

## 2. What C++ adds to C

C++ started as a superset of C, so almost everything from Lesson 5 still works. On top of it you get:

| C | C++ |
|---|---|
| `printf`, `scanf` | `std::cout <<`, `std::cin >>` (type-safe) |
| `char name[32]` + `strcpy` | `std::string` that grows by itself |
| `malloc`/`realloc` array | `std::vector` |
| pointers to change arguments | **references** (`int&`) |
| `struct` + functions | **classes** with methods, constructors, destructors |
| `malloc`/`free` | **RAII** and smart pointers, so freeing is automatic |
| write `max_int`, `max_double` ... | **templates**: write `max<T>` once |
| write your own sort, list, hash table | the **STL**: `sort`, `map`, `unordered_map` ... |
| return `-1` on error | **exceptions** (`throw`, `try`, `catch`) |

Compile with `g++` instead of `gcc`, and name files `.cpp`:

```bash
g++ -std=c++17 -Wall -Wextra -g 01_hello.cpp -o 01_hello
```

The same four-step pipeline from Lesson 5 runs underneath.

## 3. Hello, C++

```cpp
// 01_hello.cpp
#include <iostream>
#include <string>

int main() {
    std::cout << "Hello, C++!\n";

    std::string name = "Sham";
    int year = 2026;
    std::cout << "Hi " << name << ", welcome to " << year << ".\n";
    return 0;
}
```

- `std::cout` is "standard output". `<<` pushes values into it, and it works out each value's type by itself, so no `%d` or `%s` codes to get wrong.
- `std::` is a **namespace**, a family name that stops clashes. The standard library lives in `std`. You'll see `using namespace std;` in tutorials to skip typing `std::`. Avoid it in real code: it pulls hundreds of names into your program.
- `//` starts a one-line comment.

## 4. std::string and std::vector

These two replace most of the risky C code from Lesson 5.

```cpp
std::string first = "Shamanth";
std::string full = first + " Patel";            // + joins strings
std::cout << full << " has " << full.size() << " characters\n";   // 14
if (full.find("Patel") != std::string::npos) { /* found */ }
if (full == "Shamanth Patel") { /* == compares the text, unlike C */ }

std::vector<int> marks = {88, 92, 75};
marks.push_back(64);                             // like Python's append
marks.push_back(99);

int sum = 0;
for (int m : marks) {                            // like "for m in marks:"
    sum += m;
}
std::cout << marks.at(1) << "\n";                // 92, with a bounds check
std::cout << marks.at(10) << "\n";               // throws std::out_of_range
```

No `malloc`, no `free`, no `'\0'`, no buffer overflow. The vector manages its own heap memory and frees it when it goes out of scope (section 6 explains how). `marks[10]` still works without a check, for speed, just like C. Use `.at()` while learning.

`auto` lets the compiler work out a type for you: `for (const auto& n : names)` saves writing `const std::string&`.

## 5. References

A **reference** is a second name for an existing variable. It does what a C pointer does for function arguments, with cleaner syntax and no NULL:

```cpp
void double_it(int& x) {      // & in a type means "reference to"
    x *= 2;                   // no * needed
}

int score = 30;
double_it(score);             // no & needed at the call
// score is now 60
```

Compare with C: `void double_it(int *x) { *x *= 2; }` called as `double_it(&score)`. Same machine code underneath; easier to read and harder to misuse.

The most common use is **`const&`**: pass a big object without copying it, and promise not to change it.

```cpp
double average(const std::vector<int>& v) {   // no copy of the whole vector
    double sum = 0;
    for (int x : v) sum += x;
    return v.empty() ? 0.0 : sum / v.size();
}
```

Rule of thumb: small things (`int`, `double`) by value; big things (`string`, `vector`, your classes) by `const&`; things the function must change by `&`.

## 6. Classes, constructors, destructors and RAII

A **class** bundles data with the functions that work on it, like a Python class. The big difference: C++ lets you control *exactly* when an object is created and destroyed.

```cpp
class BankAccount {
public:
    BankAccount(std::string owner, double opening)      // constructor
        : owner_(std::move(owner)), balance_(opening) {
        std::cout << "  [open account for " << owner_ << "]\n";
    }

    ~BankAccount() {                                     // destructor
        std::cout << "  [close account for " << owner_ << "]\n";
    }

    void deposit(double amount) { if (amount > 0) balance_ += amount; }

    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance_) return false;
        balance_ -= amount;
        return true;
    }

    double balance() const { return balance_; }         // const: read-only method

private:
    std::string owner_;
    double balance_;
};
```

- **Constructor**: same name as the class, runs when an object is created. Python's `__init__`. The `: owner_(...), balance_(...)` part is the **member initialiser list**, the preferred way to set fields.
- **Destructor**: `~` plus the class name, runs automatically when the object is destroyed. Python has `__del__`, but you never know when it runs. In C++ you know exactly.
- **`public` / `private`**: outside code can call `deposit` but cannot touch `balance_` directly. Python only has the `_name` convention; C++ enforces it.
- The trailing `_` on member names is just a common style.

Now the key part. Objects created inside `{ }` are destroyed at the closing `}`, in reverse order:

```cpp
int main() {
    std::cout << "start of main\n";
    {
        BankAccount acc("Sham", 1000.0);
        acc.deposit(500.0);
        if (!acc.withdraw(5000.0)) {
            std::cout << "withdraw 5000 refused, not enough money\n";
        }
        acc.withdraw(200.0);
        std::cout << "Sham has Rs " << acc.balance() << "\n";
        LogFile log("bank_log.txt");       // a class that opens a file
        log.write("balance checked");
        std::cout << "end of block\n";
    }   // <- both destructors run here
    std::cout << "end of main\n";
}
```

```
start of main
  [open account for Sham]
withdraw 5000 refused, not enough money
Sham has Rs 1300
  [log file opened]
end of block
  [log file closed]
  [close account for Sham]
end of main
```

This is **RAII**: *Resource Acquisition Is Initialisation*. The name is awkward but the idea is simple: **tie every resource (memory, a file, a lock, a network connection) to an object. The constructor acquires it, the destructor releases it.** Because destructors always run when the scope ends, even if an exception is thrown, you can't forget to clean up. `std::string`, `std::vector`, `std::ofstream` and smart pointers are all RAII classes. It's how C++ solves C's leak and use-after-free problems without a garbage collector. Python's `with open(...) as f:` is the same idea, added later.

## 7. Inheritance and virtual functions

A class can **inherit** from another, getting its members and adding or changing behaviour.

```cpp
class Shape {
public:
    virtual ~Shape() = default;              // base classes need a virtual destructor
    virtual double area() const = 0;         // "= 0": every child MUST provide this
    virtual std::string name() const { return "shape"; }
};

class Circle : public Shape {                // a Circle IS A Shape
public:
    explicit Circle(double r) : r_(r) {}
    double area() const override { return 3.14159 * r_ * r_; }
    std::string name() const override { return "circle"; }
private:
    double r_;
};
```

With `Rectangle` and `Square` defined the same way (see `05_inheritance.cpp`), you can keep different shapes in one list and treat them all as `Shape`:

```cpp
std::vector<std::unique_ptr<Shape>> shapes;
shapes.push_back(std::make_unique<Circle>(1.0));
shapes.push_back(std::make_unique<Rectangle>(3.0, 4.0));
shapes.push_back(std::make_unique<Square>(2.0));

for (const auto& s : shapes) {
    std::cout << s->name() << " area = " << s->area() << "\n";
}
```

```
circle area = 3.14159
rectangle area = 12
square area = 4
```

**`virtual`** tells C++ to pick the right `area()` at run time based on the *real* object, not the type of the pointer. In Python every method behaves this way automatically. C++ makes you ask for it, because the run-time lookup (through a hidden table of function pointers called the **vtable**) costs a tiny bit of speed. **`override`** asks the compiler to check you really are replacing a parent method, which catches typos. A class with an `= 0` method is **abstract**: you can't create a plain `Shape`.

## 8. Templates: write once, use with any type

```cpp
template <typename T>
T biggest(const std::vector<T>& items) {
    T best = items.at(0);
    for (const T& x : items) {
        if (x > best) best = x;
    }
    return best;
}

biggest(std::vector<int>{72, 95, 88});                     // 95
biggest(std::vector<double>{19.5, 4.25, 99.99});           // 99.99
biggest(std::vector<std::string>{"Asha", "Meera", "Ravi"}); // "Ravi"
```

Python gets this for free with duck typing, checked at run time. A C++ **template** is a recipe: for each type you use, the compiler writes and optimises a separate copy at compile time. So it's as fast as hand-written code, and a type without `>` is caught before the program ever runs. The cost is longer compile times and, famously, very long error messages. `std::vector<int>` is itself a class template: `vector<T>` with `T = int`. C++20 **concepts** let you state requirements like "T must support `>`", which makes those errors much shorter.

## 9. The STL: containers and algorithms

The Standard Template Library gives you tested, fast data structures. Your Python knowledge maps over directly:

| C++ container | Python cousin | Notes |
|---|---|---|
| `std::vector<T>` | `list` | the default choice; items side by side in memory |
| `std::array<T, N>` | fixed tuple | size fixed at compile time |
| `std::string` | `str` | but it's changeable |
| `std::unordered_map<K, V>` | `dict` | hash table, fastest lookups |
| `std::map<K, V>` | `dict` kept sorted by key | slower, but ordered |
| `std::unordered_set<T>`, `std::set<T>` | `set` | unordered (fast) or sorted |
| `std::deque<T>` | `collections.deque` | fast at both ends |
| `std::priority_queue<T>` | `heapq` | biggest item on top |

And `<algorithm>` gives you functions that work on any container:

```cpp
std::vector<int> v = {42, 7, 19, 88, 3, 56};
std::sort(v.begin(), v.end());                                  // 3 7 19 42 56 88
int total = std::accumulate(v.begin(), v.end(), 0);             // 215
auto big = std::count_if(v.begin(), v.end(), [](int x) { return x > 20; });   // 3

std::map<std::string, int> marks = {{"Ravi", 74}, {"Asha", 88}};
marks["Meera"] = 95;
for (const auto& [name, m] : marks) {        // C++17 structured binding
    std::cout << name << ": " << m << "\n";  // Asha, Meera, Ravi: sorted by key
}
```

`v.begin()` and `v.end()` are **iterators**, pointer-like objects marking the start and one-past-the-end. Algorithms take a range as a pair of iterators. C++20 ranges let you write just `std::ranges::sort(v)`.

## 10. Smart pointers: heap memory without delete

C++ has `new` and `delete`, its versions of `malloc` and `free`. In modern C++ you should almost never type them. Use a smart pointer, an RAII class that deletes for you.

```cpp
{
    auto m = std::make_unique<Model>("tiny-llm");   // allocate
    auto moved = std::move(m);                      // hand ownership over
}                                                   // freed here, automatically

std::shared_ptr<Model> keep;
{
    auto a = std::make_shared<Model>("embedder");
    auto b = a;                                     // owners: 2
    keep = b;                                       // owners: 3
}                                                   // a and b gone; owners: 1
keep.reset();                                       // last owner lets go: freed
```

| Smart pointer | Owners | Use it when |
|---|---|---|
| `std::unique_ptr<T>` | exactly one; can be moved, not copied | almost always. Zero extra cost over a raw pointer |
| `std::shared_ptr<T>` | many; keeps a count, frees at zero | several parts of a program genuinely share an object |
| `std::weak_ptr<T>` | watches a `shared_ptr` without owning | breaking cycles (A owns B, B points back to A) |

`shared_ptr`'s counting is how Python manages memory too: every Python object carries a **reference count**, and CPython frees it when the count hits zero. Run `08_smart_pointers.cpp` to watch the `load` and `free` messages appear at exactly the lines you expect.

## 11. Lambdas: small functions you can pass around

A **lambda** is an unnamed function written inline, like Python's `lambda`, but it can hold several statements.

```cpp
auto square = [](int x) { return x * x; };       // square(9) == 81

int bonus = 5;
auto add_bonus = [bonus](int m) { return m + bonus; };   // copies bonus in

int counter = 0;
auto tick = [&counter]() { counter++; };                 // uses counter by reference

std::sort(cls.begin(), cls.end(),
          [](const Student& a, const Student& b) { return a.marks > b.marks; });
// Python: cls.sort(key=lambda s: -s.marks)
```

The `[ ]` part is the **capture list**: which outside variables the lambda can see, copied (`[bonus]`) or by reference (`[&counter]`). `[&]` captures everything by reference, which is handy but can leave a lambda pointing at variables that no longer exist.

## 12. Modern C++ style in ten rules

C++ is huge, with 45 years of features. Modern code uses a sensible subset:

1. Use `std::vector` and `std::string`, not raw arrays and `char*`.
2. Never write `new`/`delete`; use `std::make_unique` (or `make_shared`).
3. Wrap every resource in an RAII class.
4. Pass big objects by `const&`.
5. Mark methods that don't change the object `const`, and use `override`.
6. Use `auto` when the type is obvious or very long.
7. Use range-based `for` and STL algorithms instead of index loops where you can.
8. Prefer `std::optional` or exceptions to magic return values like `-1`.
9. Compile with `-Wall -Wextra`, and test with `-fsanitize=address`.
10. Pick one standard (C++17 or C++20) and stick to it across the project.

## 13. Where C++ is used today

| Area | Examples |
|---|---|
| Game engines | Unreal Engine, most AAA games; Unity's engine core |
| Finance and trading | low-latency trading systems, where microseconds are money |
| Browsers | Chrome (and its V8 JavaScript engine), Firefox (alongside Rust) |
| AI frameworks | the core of **PyTorch** (ATen, LibTorch), TensorFlow, ONNX Runtime |
| Running LLMs locally | **llama.cpp**, a popular way to run open models on a laptop (Lesson 23) |
| Databases and infrastructure | MySQL, MongoDB, ClickHouse, much of Google's and Meta's backend |
| Desktop apps | Adobe Photoshop, Microsoft Office, Blender |
| Embedded and robotics | cars, drones, ROS robots |

Notice the AI rows. When you write `torch.matmul(a, b)` in Python, the real work happens in C++ and CUDA. Python is the friendly steering wheel; C++ is the engine.

## 14. Calling C++ from Python with pybind11

So how does Python call C++? The most popular bridge is **pybind11** (PyTorch uses it). You write a C++ function plus a few lines describing it:

```cpp
#include <pybind11/pybind11.h>
#include <pybind11/stl.h>          // converts Python lists <-> std::vector

double dot(const std::vector<double>& a, const std::vector<double>& b) {
    double sum = 0;
    for (size_t i = 0; i < a.size(); i++) sum += a[i] * b[i];
    return sum;
}

PYBIND11_MODULE(fastmath, m) {
    m.def("dot", &dot, "dot product of two lists");
}
```

Compile it into a shared library and Python can `import fastmath; fastmath.dot([1, 2, 3], [4, 5, 6])`. The full file with build commands is `code/06-cpp/pybind_example.cpp`. It needs `pip install pybind11`, so it isn't part of the Makefile. Newer projects also use **nanobind** (a lighter successor by the same author) or Cython.

---

## Build along

All examples are in [`code/06-cpp/`](../../../code/06-cpp/), with a README listing each file's expected output. Run `make` to build them all, then run each one and read its source side by side.

Then build the project in [`code/06-cpp/inventory/`](../../../code/06-cpp/inventory/): a shop inventory with an `Item` class, an `Inventory` class that owns a `std::vector<Item>`, STL algorithms (`sort`, `remove_if`, `accumulate`), `std::optional` for safe number parsing, and RAII file streams that save to `inventory.txt`.

```bash
cd code/06-cpp/inventory
make
./inventory add pen 50 10
./inventory add notebook 20 45.5
./inventory add eraser 3 5
./inventory sell notebook 4
./inventory sell eraser 10       # refused: only 3 in stock
./inventory list
./inventory low                  # items with fewer than 5 in stock
./inventory value
```

```
Item             Qty     Price       Value
eraser             3      5.00       15.00
notebook          16     45.50      728.00
pen               50     10.00      500.00
Item             Qty     Price       Value
eraser             3      5.00       15.00
Total stock value: Rs 1243.00
```

Compare it with the C grade book from Lesson 5: no `malloc`, no `free`, no `strcpy`, no `fclose`, yet nothing leaks. Run `make asan` and `valgrind ./inventory list` to confirm.

## Key terms

- **Namespace (`std::`)**, **`iostream`**, **`std::string`**, **`std::vector`**
- **Reference (`&`)**, **`const&`**, **`auto`**
- **Class**, **constructor**, **destructor**, **member initialiser list**, **`public` / `private`**
- **RAII** (Resource Acquisition Is Initialisation)
- **Inheritance**, **`virtual`**, **`override`**, **abstract class**, **vtable**
- **Template**, **concepts**
- **STL**, **container**, **iterator**, **algorithm**
- **`unique_ptr`**, **`shared_ptr`**, **`weak_ptr`**, **move**, **reference count**
- **Lambda**, **capture list**
- **pybind11**

## Check yourself

1. What is RAII, and how does it stop the memory leaks and unclosed files that are easy to create in C?
2. When should a function take a parameter by value, by `&`, and by `const&`?
3. What does `virtual` do, and what would `s->area()` print for a `Circle` stored as a `Shape` pointer if `area` were *not* virtual?
4. What is the difference between `unique_ptr` and `shared_ptr`, and which one should be your default?

## Try this next

1. **Add a `Triangle`** to `05_inheritance.cpp` with base and height, override `area()` and `name()`, and add one to the vector. Then misspell `name` as `Name` in Triangle: with `override` the compiler stops you; without it, the program builds and quietly prints `shape`. That silent bug is why `override` exists.
2. **Add a reorder report** to the inventory: `./inventory low 20` already lists items under 20; add a command `reorder N` that prints how many of each low item to buy to bring it up to N, using `std::for_each` or a range-based `for`.
3. **Word counter.** Read a text file with `std::ifstream`, count each word in an `std::unordered_map<std::string, int>`, copy the pairs into a `std::vector`, sort by count with a lambda, and print the top 10. Then do the same in five lines of Python with `collections.Counter` and compare both the code and the speed on a large file.

**Previous:** [Lesson 5](05-c-from-scratch.md) · **Next:** [Lesson 7: High-level languages, compilers and interpreters](07-high-level-languages-compilers-interpreters.md)
