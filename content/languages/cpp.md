---
name: "C++"
year: 1985
by: "Bjarne Stroustrup"
shelf: "Close to the machine"
typing: "static"
runs: "compiled to machine code"
files: ".cpp, .hpp"
books: [M6, T4]
order: 3
---

C with classes, templates and a large toolbox, for big programs that must be fast.

## What it is

Stroustrup wanted the speed of C with better ways to organise large programs. C++ added classes, then templates, then smart pointers that clean up memory for you. It is one of the largest languages in use, and most teams agree on a smaller set of features to stick to.

> **Real-life example:** Many of the biggest video games, web browsers and film effects tools are built in C++.

## A first taste

```cpp
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> books{"Binary", "Logic", "C++"};
    for (const auto& title : books) {
        std::cout << "On the shelf: " << title << '\n';
    }
}
```

To try it: g++ -std=c++17 hello.cpp -o hello && ./hello.

## Good at

- Top speed with high-level tools
- Games, browsers, trading and simulation
- Decades of libraries

## Watch out for

- Very large, and slow to master
- Long compile times and difficult error messages

## Your path, from zero to master's level

This page is a complete course. You do not need to know C first. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### From text to a running program

A computer's chip cannot read C++. A **compiler** translates your file into the numbers the chip understands. You write, you compile, you run.

1. Get a compiler. Linux: install `g++`. Mac: type `xcode-select --install` in the Terminal. Windows: install Visual Studio Community and tick "Desktop development with C++", or install WSL and then `g++` inside it.
2. Save this as `hello.cpp`:

```cpp
#include <iostream>

int main() {
    std::cout << "Hello\n";
}
```
```text
Hello
```

3. In a terminal, in the same folder: `g++ -std=c++20 -Wall -Wextra hello.cpp -o hello`
4. Run it: `./hello`

`#include <iostream>` brings in printing and reading. Every program starts at `main`. `std::cout` is the screen, and `<<` sends things to it. `std::` means "from the standard library". `\n` starts a new line. `-Wall -Wextra` asks for warnings: read every one.

#### Values and names

A **variable** is a named box in memory. In C++ each box has a **type** that never changes.

> **Real-life example:** Boxes in a kitchen: an egg tray holds eggs, a bottle holds milk. You can swap the eggs for other eggs, but you cannot pour milk into the egg tray.

```cpp
int price = 40;
const double rate = 0.18;
std::string name = "Asha";
bool member = true;
auto total = price * 3;
price = 99;
std::cout << name << " pays " << total << " " << member << "\n";
std::cout << 7 / 2 << " " << 7 / 2.0 << " " << rate << "\n";
```
```text
Asha pays 120 1
3 3.5 0.18
```

(From here on, short pieces like this one go inside `main`.)

`int` is a whole number, `double` a decimal, `std::string` text, `bool` yes or no (printed as 1 or 0). `auto` says "work out the type from the value". `const` seals the box. Two whole numbers divide to a whole number and drop the rest.

**Predict:** `int x; std::cout << x;` What is printed? *(Answer: nobody knows. A plain `int` is not cleaned for you, and reading it is an error. Write `int x{};` or `int x = 0;`.)*

#### Choices and loops

```cpp
std::vector<int> marks{35, 72, 95};
for (int m : marks) {
    if (m >= 90) {
        std::cout << m << " excellent\n";
    } else if (m >= 50) {
        std::cout << m << " pass\n";
    } else {
        std::cout << m << " try again\n";
    }
}
for (int i = 3; i > 0; --i) std::cout << i << " ";
std::cout << "go\n";
```
```text
35 try again
72 pass
95 excellent
3 2 1 go
```

The first loop reads "for each `m` in `marks`". The second has three parts: start, continue while, step. Compare with `==`: a single `=` stores a value.

**Predict:** swap the first two tests, so that `m >= 50` comes first. What does 95 print? *(Answer: "pass". The first true branch wins.)*

#### Vectors and text

A `std::vector` is a row of values that can grow. It is the container to use unless you have a reason not to.

```cpp
std::vector<std::string> fruits{"mango", "apple"};
fruits.push_back("banana");
std::cout << fruits[0] << " " << fruits.back() << " " << fruits.size() << "\n";
std::string s = fruits[1] + "!";
std::cout << s << " " << s.size() << "\n";
```
```text
mango banana 3
apple! 6
```

Counting starts at 0. `fruits[9]` is not checked: it reads memory that is not yours. `fruits.at(9)` checks and reports an error. While you learn, use `at`.

#### Functions

```cpp
#include <iostream>
#include <string>

int with_copy(int n) { n += 1; return n; }
void with_reference(int& n) { n += 1; }
void greet(const std::string& name) { std::cout << "Hi " << name << "\n"; }

int main() {
    int x = 5;
    with_copy(x);
    std::cout << x << "\n";
    with_reference(x);
    std::cout << x << "\n";
    greet("Ravi");
}
```
```text
5
6
Hi Ravi
```

Normally a function gets a **copy**. The `&` after a type makes a **reference**: another name for the same box, so changes reach the original.

A rule that serves well: small things (`int`, `double`) as a copy, large things you only read as `const T&`, and `T&` when changing the original is the purpose.

**Predict:** you pass a vector with a million items as `std::vector<int> v`. What is wrong? *(Answer: nothing breaks, but all million items are copied at every call. Write `const std::vector<int>& v`.)*

#### Reading an error message

Compile errors in C++ can run to a hundred lines. Fix **only the first one**, then compile again: the rest are often echoes.

| Message | What it means |
|---|---|
| `expected ';' before ...` | the line above has no semicolon |
| `'x' was not declared in this scope` | misspelt, or a missing `#include` or `std::` |
| `undefined reference to ...` | declared but never written, or a file is missing from the compile command |
| `Segmentation fault` while running | the program touched memory that is not its own |

**You are ready for level 2 when** you can write, without looking, a function that returns the largest number in a vector.

#### Theory recap

C++ adds classes, templates and a big standard library to C, while staying fast. Games, browsers, trading systems and engines use it. Start with types, loops, functions, `std::string` and `std::vector`.

### Level 2: Confident

#### Classes that keep their promises

A **class** joins data with the only functions allowed to touch it. So a rule, such as "the balance is never negative", is enforced in one place.

```cpp
#include <iostream>
#include <stdexcept>

class Account {
public:
    explicit Account(int start) : balance_{start} {
        if (start < 0) throw std::invalid_argument("negative start");
    }
    void withdraw(int amount) {
        if (amount > balance_) throw std::runtime_error("not enough money");
        balance_ -= amount;
    }
    int balance() const { return balance_; }

private:
    int balance_;
};

int main() {
    Account a{100};
    a.withdraw(30);
    try {
        a.withdraw(500);
    } catch (const std::exception& e) {
        std::cout << "Problem: " << e.what() << "\n";
    }
    std::cout << a.balance() << "\n";
}
```
```text
Problem: not enough money
70
```

The function with the class's own name is the **constructor**, which sets up a new object. `const` after `balance()` promises that asking changes nothing. `throw` reports an error, and `catch` handles it.

#### Objects that clean up after themselves

This is the most important idea in C++. When an object goes out of scope (at its closing bracket), its **destructor** runs by itself, even if an error is thrown. So tie every resource to an object: memory, files, locks. The idea is called **RAII**.

```cpp
#include <iostream>
#include <memory>

struct Door {
    Door() { std::cout << "open\n"; }
    ~Door() { std::cout << "close\n"; }
};

int main() {
    {
        auto d = std::make_unique<Door>();
        std::cout << "inside\n";
    }
    std::cout << "after\n";
}
```
```text
open
inside
close
after
```

> **Real-life example:** A hotel door that locks itself when you walk out. You cannot forget it, not even when you run out because of a fire alarm.

`std::unique_ptr` owns one object and deletes it at the end. `std::shared_ptr` counts its owners, and the last one deletes. With these and `std::vector`, you should almost never write `new` or `delete` yourself.

**Predict:** you write `auto e = d;` for a `unique_ptr`. What happens? *(Answer: it does not compile. There can be only one owner. `std::move(d)` hands the ownership over, and `d` is empty afterwards.)*

#### The standard library does the work

```cpp
#include <algorithm>
#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    std::vector<int> v{5, 2, 9, 2};
    std::sort(v.begin(), v.end());
    auto big = std::count_if(v.begin(), v.end(), [](int n) { return n > 2; });
    std::cout << v.front() << " " << v.back() << " " << big << "\n";

    std::map<std::string, int> count;
    for (std::string w : {"to", "be", "to"}) ++count[w];
    for (const auto& [word, n] : count) std::cout << word << "=" << n << " ";
    std::cout << "\n";
}
```
```text
2 9 2
be=1 to=2
```

`[](int n) { return n > 2; }` is a **lambda**, a small function without a name. `std::map` keeps its keys sorted, and `std::unordered_map` is usually faster when order does not matter.

> **Warning:** Adding to a vector can move it to a new place in memory. References and iterators to its items then point at the old place. Do not hold on to them while you add.

#### Theory recap

Learn classes, references, the standard containers (`vector`, `map`, `unordered_map`) and algorithms (`sort`, `find_if`), and **RAII**: objects that clean up after themselves when they go out of scope.

#### Another program to read

```cpp
#include <algorithm>
#include <iostream>
#include <memory>
#include <string>
#include <unordered_map>
#include <vector>

struct Train {
    std::string name;
    int minutes;
    ~Train() { std::cout << "  (freed " << name << ")\n"; }   // RAII: cleanup is automatic
};

int main() {
    std::vector<std::unique_ptr<Train>> trains;
    trains.push_back(std::make_unique<Train>(Train{"Shatabdi", 300}));
    trains.push_back(std::make_unique<Train>(Train{"Vande Bharat", 270}));
    trains.push_back(std::make_unique<Train>(Train{"Express", 420}));

    std::sort(trains.begin(), trains.end(),
              [](const auto& a, const auto& b) { return a->minutes < b->minutes; });
    for (const auto& t : trains) std::cout << t->name << ": " << t->minutes << " min\n";

    std::unordered_map<std::string, int> fares{{"sleeper", 450}, {"AC 3-tier", 1150}};
    std::cout << "AC 3-tier fare: Rs " << fares["AC 3-tier"] << "\n";
    std::cout << "leaving main...\n";
}
```

**What you should see:** Trains sorted by travel time with a lambda, a quick map lookup, and then each train freed automatically when the program ends: no `delete` anywhere.

```text
  (freed Shatabdi)
  (freed Vande Bharat)
  (freed Express)
Vande Bharat: 270 min
Shatabdi: 300 min
Express: 420 min
AC 3-tier fare: Rs 1150
leaving main...
  (freed Vande Bharat)
  (freed Shatabdi)
  (freed Express)
```

### Level 3: Advanced

#### Moving instead of copying

Copying a vector copies all its items. **Moving** takes over its inner pointer and leaves the old one empty, which is quick for any size.

```cpp
std::vector<int> a(1000, 7);
std::vector<int> b = std::move(a);
std::cout << b.size() << " " << a.size() << "\n";
```
```text
1000 0
```

`std::move` moves nothing by itself. It only marks `a` as "may be emptied", and the vector's **move constructor** does the work. In general, a moved-from object of the standard library is valid but in an unspecified state: give it a new value or let it go. (For vectors made this way, empty is guaranteed.)

If your class has only members that manage themselves, write no copy, move or destructor at all. This is the **rule of zero**. If you need one of the five, think about all five.

#### Templates and concepts

A **template** is a pattern from which the compiler makes a real function for each type used. A **concept** states what the type must be able to do, and turns a page of errors into one line.

```cpp
#include <concepts>
#include <iostream>
#include <string>

template <typename T>
concept Addable = requires(T a, T b) {
    { a + b } -> std::convertible_to<T>;
};

template <Addable T>
T sum(T a, T b) { return a + b; }

int main() {
    std::cout << sum(2, 3) << " " << sum(std::string("ab"), std::string("c")) << "\n";
}
```
```text
5 abc
```

There is no cost while running, because each version is as good as one written by hand. You pay in compile time and program size.

#### Threads

Two threads that touch the same variable at once, one of them writing, make a **data race**: the program then has no defined meaning. Protect shared data with a mutex, or use an atomic for one simple value.

```cpp
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

int main() {
    long count = 0;
    std::mutex m;
    {
        std::vector<std::jthread> threads;
        for (int t = 0; t < 4; ++t) {
            threads.emplace_back([&] {
                for (int i = 0; i < 10000; ++i) {
                    std::scoped_lock lock(m);
                    ++count;
                }
            });
        }
    }
    std::cout << count << "\n";
}
```
```text
40000
```

`scoped_lock` unlocks at its closing bracket, and `jthread` waits for its thread to finish at its own. That is RAII again.

**Predict:** why are the inner brackets around `threads` there? *(Answer: at their end the `jthread` objects are destroyed, which waits for all of them. Without the brackets, `count` would be printed while threads were still working.)*

#### Find bugs and measure

Test with `-fsanitize=address,undefined`, and separately with `-fsanitize=thread`. Measure speed with `-O2`, never without it. A profiler such as `perf` shows where time goes. Often the winner is memory layout: a vector of values beats a list of scattered nodes, because the processor's cache loads neighbours together.

#### Theory recap

Advanced C++: smart pointers (`unique_ptr`, `shared_ptr`), move semantics, templates and concepts, lambdas, concurrency, and modern C++17 and C++20 style.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### Zero overhead, and what it costs elsewhere

The guiding rule of C++ is: what you do not use, you do not pay for, and what you do use, you could not write better by hand. It explains much that looks odd. Array positions are not checked, because a check would cost everyone. Functions are not virtual by default, because the lookup would cost everyone. The bill is paid in other ways: a large language, undefined behaviour and slow builds.

The rule is not perfectly kept either. Passing a `unique_ptr` to a function can be slower than a raw pointer on common systems, because the calling convention forces it through memory. Finding and measuring such gaps is good small research.

#### Running code while compiling

`constexpr` functions can run inside the compiler:

```cpp
constexpr auto power = [](long base, int n) {
    long r = 1;
    while (n-- > 0) r *= base;
    return r;
};
static_assert(power(2, 10) == 1024);
std::cout << power(3, 4) << "\n";
```
```text
81
```

`static_assert` is checked before the program exists. Templates were found, by accident, to be a complete programming language, and `constexpr` made that power readable. The next step is **reflection**: code that asks about types and generates more code. It was voted into C++26.

#### Memory order

By default atomics behave as if all threads agreed on one order (`seq_cst`). Weaker orders are quicker on some chips. A `release` store seen by an `acquire` load makes everything written before it visible. Lock-free code built from weaker orders is easy to get wrong, and tests on x86 hide mistakes that show on ARM, because x86 reorders less. Researchers check such code with formal models and tools that explore every allowed order.

#### Can C++ become memory safe?

Reports from large projects say that most of their serious security bugs were memory errors. Proposed answers include checked standard containers, "profiles" that forbid risky features, borrow checking in the style of Rust, and rewriting in another language. Each trades old code, speed and guarantees differently. Stroustrup's 2020 paper on the reading list shows how the language has chosen between compatibility and change for decades. Read it with this argument in mind.

#### Open questions to work on

- Which safety checks can stay on in production, and what do they really cost?
- Do concepts make error messages easier for learners? By how much, measured on people?
- Which parts of a large program cause most of its compile time?

**A master's-size project:** Build a small container library and compare it with the standard one for speed and error messages. Fix your benchmark before you tune anything. For the messages, give five people the same broken programs and time them.

#### Theory recap

The memory model, template metaprogramming, compiler behaviour and high-performance design (see M6).

## Project: a bank with a history, step by step

You will build a small bank that keeps every transaction, refuses impossible ones and can print a statement. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: money.** Decimals cannot store 0.1 exactly, so keep whole cents or paise. How do you print 1050 as 10.50, and 1005 as 10.05?

<details><summary>Show step 1</summary>

```cpp
#include <format>
#include <iostream>

std::string show(long paise) {
    return std::format("{}{}.{:02}", paise < 0 ? "-" : "", std::abs(paise) / 100, std::abs(paise) % 100);
}
int main() { std::cout << show(1050) << " " << show(1005) << " " << show(-5) << "\n"; }
```
```text
10.50 10.05 -0.05
```

`{:02}` pads with a zero to two digits. `std::format` needs a recent compiler, such as GCC 13 or newer.

</details>

**Step 2: an account that keeps its history.** If you store the balance **and** the list, they can disagree. What if you store only the list and work out the balance?

<details><summary>Show step 2</summary>

```cpp
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

struct Entry { std::string what; long paise; };

class Account {
public:
    void add(std::string what, long paise) { entries_.push_back({std::move(what), paise}); }
    long balance() const {
        return std::accumulate(entries_.begin(), entries_.end(), 0L,
                               [](long sum, const Entry& e) { return sum + e.paise; });
    }
private:
    std::vector<Entry> entries_;
};

int main() {
    Account a;
    a.add("salary", 5000);
    a.add("tea", -150);
    std::cout << a.balance() << "\n";
}
```
```text
4850
```

There is one source of truth, so nothing can disagree.

</details>

**Step 3: transfers that never lose money.** A transfer is two changes. If the second fails, the first must not remain. In which order do you check and change?

<details><summary>Show the whole program</summary>

```cpp
#include <cstdlib>
#include <format>
#include <iostream>
#include <map>
#include <numeric>
#include <stdexcept>
#include <string>
#include <vector>

std::string show(long paise) {
    return std::format("{}{}.{:02}", paise < 0 ? "-" : "", std::abs(paise) / 100, std::abs(paise) % 100);
}

struct Entry { std::string what; long paise; };

class Account {
public:
    void add(std::string what, long paise) { entries_.push_back({std::move(what), paise}); }
    long balance() const {
        return std::accumulate(entries_.begin(), entries_.end(), 0L,
                               [](long sum, const Entry& e) { return sum + e.paise; });
    }
    const std::vector<Entry>& entries() const { return entries_; }
private:
    std::vector<Entry> entries_;
};

class Bank {
public:
    void open(const std::string& name) {
        if (!accounts_.try_emplace(name).second) throw std::invalid_argument(name + " already exists");
    }
    void deposit(const std::string& name, long paise) {
        check(paise);
        find(name).add("deposit", paise);
    }
    void transfer(const std::string& from, const std::string& to, long paise) {
        check(paise);
        Account& a = find(from);
        Account& b = find(to);
        if (a.balance() < paise) throw std::runtime_error(from + " has only " + show(a.balance()));
        a.add("to " + to, -paise);
        b.add("from " + from, paise);
    }
    void statement(const std::string& name) {
        const Account& a = find(name);
        std::cout << name << "\n";
        for (const auto& [what, paise] : a.entries()) std::cout << std::format("  {:<12}{:>9}\n", what, show(paise));
        std::cout << std::format("  {:<12}{:>9}\n", "balance", show(a.balance()));
    }
private:
    static void check(long paise) {
        if (paise <= 0) throw std::invalid_argument("amount must be positive");
    }
    Account& find(const std::string& name) {
        auto it = accounts_.find(name);
        if (it == accounts_.end()) throw std::invalid_argument("no account for " + name);
        return it->second;
    }
    std::map<std::string, Account> accounts_;
};

int main() {
    Bank bank;
    bank.open("Asha");
    bank.open("Ravi");
    bank.deposit("Asha", 50000);
    bank.transfer("Asha", "Ravi", 12550);
    auto attempt = [](auto action) {
        try {
            action();
        } catch (const std::exception& e) {
            std::cout << "Refused: " << e.what() << "\n";
        }
    };
    attempt([&] { bank.transfer("Ravi", "Asha", 99900); });
    attempt([&] { bank.transfer("Asha", "Meera", 100); });
    bank.statement("Asha");
    bank.statement("Ravi");
}
```
```text
Refused: Ravi has only 125.50
Refused: no account for Meera
Asha
  deposit        500.00
  to Ravi       -125.50
  balance        374.50
Ravi
  from Asha      125.50
  balance        125.50
```

`transfer` looks up both accounts and checks the balance before it changes anything. A missing receiver is found while nothing has happened yet.

</details>

**Step 4: make it yours.**

1. Beginner: add `withdraw`.
2. Confident: save the entries to a file and load them again.
3. Advanced: `b.add` could run out of memory after `a.add` worked. Make `transfer` all or nothing even then.
4. Master's: let several threads transfer at once. Find a lock order that cannot deadlock, and argue why.

## Test yourself

```tutor
# Values and types -> values-and-names
? What is `9 / 2` in C++?
= 4
~ Both sides are whole numbers.
! Whole number division drops the rest.
? What type does `auto x = 2.5;` give?
= double
~ Which type do decimal numbers have by default?
! `auto` takes the type of the value, and `2.5` is a `double`.
? Which line leaves `x` with an unknown value?
* `int x;`
- `int x{};`
- `int x = 0;`
~ Which one does not say what should be inside?
! A plain local `int` is not cleaned. Empty curly brackets mean zero.
# Functions and references -> functions
? What does this print?
| void f(int n) { n = 9; }
| int x = 1; f(x);
| std::cout << x;
= 1
~ Does `f` get the box or a copy of what is in it?
! Without `&`, the function changes its own copy.
? Best way to pass a large vector that is only read?
* `const std::vector<int>&`
- `std::vector<int>`
- `std::vector<int>*`
~ Which one avoids the copy, promises not to change it, and cannot be null?
! A const reference is quick and safe.
? What is wrong here?
| int& f() { int x = 5; return x; }
* The reference points at a variable that is gone
- `int&` cannot be returned
- `x` must be `const`
~ How long does `x` live?
! `x` ends with the function. Return the value instead.
# Vectors -> vectors-and-text
? `std::vector<int> v{4, 5, 6};` What is `v[1]`?
= 5
~ What position does the first item have?
! Positions start at 0.
? Which one reports an error for a wrong position?
* `v.at(10)`
- `v[10]`
- Both
~ One of them was made for speed, the other checks.
! `at` throws `std::out_of_range`. `[]` does not look.
? Why can `v.push_back(x)` break a reference to `v[0]`?
* The vector may move to a new place in memory
- It sorts the items
- References last only one line
~ What must a vector do when its reserved space is full?
! It moves everything to a bigger block, and the old one is freed.
# Cleaning up -> objects-that-clean-up-after-themselves
? When does the destructor of a local object run?
* At the closing bracket of its scope
- When the program ends
- When you call `delete`
~ Think of the hotel door.
! At the end of the scope, also when an error is thrown.
? Which pointer allows exactly one owner?
= std::unique_ptr || unique_ptr
~ Its name says "one of a kind".
! It cannot be copied, only moved.
? Two objects hold a `shared_ptr` to each other. What happens at the end?
* They are never freed
- Both are freed
- The program crashes
~ The last owner frees. Can either count reach zero?
! Each keeps the other alive. Use a `weak_ptr` for one direction.
# Moving and templates -> moving-instead-of-copying
? What does `std::move(a)` do by itself?
* It only marks `a` as something that may be emptied
- It copies `a`
- It deletes `a`
~ Which function does the real work?
! It is a cast. The move constructor or assignment does the moving.
? Your class has a `std::string` and a `std::vector`. How many of the five special functions should you write?
= 0 || zero || none
~ Do the members already manage themselves?
! The rule of zero: the compiler's versions are right.
? What do concepts improve most?
* Error messages and clear requirements
- Speed while running
- Program size
~ When are they checked?
! They are checked while compiling and say what a type is missing.
# Threads and memory order -> threads
? What is a data race?
* Two threads use one variable at once without protection, and one writes
- Two threads wait for each other
- One thread is slower than the other
~ One of these is called a deadlock. Which one is about reading and writing?
! It makes the whole program undefined, not just the value.
? Why use `scoped_lock` instead of `m.lock()` and `m.unlock()`?
* It unlocks even if an error is thrown
- It is faster
- It works with more threads
~ Which big idea of C++ is this?
! RAII: the unlock is tied to the end of the scope.
? Lock-free code passes all tests on x86. Is it right on ARM?
* Not necessarily, because ARM reorders more
- Yes, C++ hides the chip
- Yes, if it compiles
~ Do both chips keep memory operations in the same order?
! x86 hides missing `acquire` and `release`. Check against the model, not one chip.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Evolving a language in and for the real world: C++ 1991-2006](https://doi.org/10.1145/1238844.1238848) (Stroustrup, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Thriving in a crowded and changing world: C++ 2006-2020](https://doi.org/10.1145/3386320) (Stroustrup, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *A Tour of C++* (Stroustrup, first published 2013). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
