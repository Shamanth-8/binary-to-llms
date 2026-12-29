# Lesson M7: High-level languages, compilers and interpreters

**Era:** 1952 to 1991 · **Time to read:** about 30 minutes

## What you'll learn

- How the first "real" programming languages appeared
- The difference between a **compiler** and an **interpreter** (the single most useful idea for comparing languages)
- Static vs dynamic typing
- Manual memory management vs garbage collection
- Why C became the foundation of modern software

---

## 1. The leap: write what you mean

Assembly ties you to one chip and makes you think like the machine. In the 1950s people asked: could we write something closer to maths or English, and have a program translate it to machine code for us?

| Year | Language / tool | Big idea |
|---|---|---|
| 1952 | **A-0** (Grace Hopper) | One of the first compilers: a program that turns other code into machine code |
| 1957 | **FORTRAN** (John Backus, IBM) | "Formula Translation". Write maths like `Y = A*X + B`. Still used in weather and physics simulations |
| 1958 | **LISP** (John McCarthy) | Code as lists, functions as values. Became the main AI language for decades |
| 1959 | **COBOL** (committee, influenced by Hopper) | English-like business language. Still runs a lot of banking and government systems |
| 1964 | **BASIC** (Kemeny and Kurtz, Dartmouth) | Simple language for students; later shipped on early home computers |
| 1970 | **Pascal** (Niklaus Wirth) | Clean, structured language for teaching |
| 1972 | **C** (Dennis Ritchie, Bell Labs) | Close to the hardware but portable. Built Unix and most operating systems since |
| 1991 | **Python** (Guido van Rossum) | Readability first; "batteries included" |

A language like FORTRAN is called **high-level**: one line can stand for many machine instructions, and the same code can be translated for different chips.

## 2. Compiler vs interpreter (the key idea)

A computer still only runs machine code. There are two main ways to get from your code to running instructions.

### Compiler: translate everything first

A **compiler** reads your whole program and translates it into a machine-code file *before* it runs. Think of translating a whole book into Kannada, then handing out the translated book.

```
hello.c  --(compiler)-->  hello.exe  --(run)--> output
```

- ✅ Fast to run: the translation is already done and can be heavily optimised.
- ✅ Many errors caught before running.
- ❌ You must recompile after each change, and recompile for each kind of machine.
- Examples: **C, C++, Rust, Go, Swift**.

### Interpreter: translate as you go

An **interpreter** reads your program and carries it out line by line (or statement by statement), at run time. Think of a live interpreter translating a speech sentence by sentence.

```
hello.py  --(python interpreter runs it directly)--> output
```

- ✅ Quick to try things: change a line, run again. Great for experiments and notebooks.
- ✅ The same code runs anywhere the interpreter is installed.
- ❌ Slower, because translation work happens while running.
- ❌ Some errors only appear when that line actually runs.
- Examples: classic **BASIC**, shell scripts; **Python** and **JavaScript** behave this way from your point of view.

### The middle path: bytecode and virtual machines

Many modern languages do both:

1. Compile source code into **bytecode**, a compact, chip-neutral instruction set.
2. Run that bytecode on a **virtual machine (VM)**, a program that acts like an imaginary CPU.

- **Java** compiles to bytecode that runs on the **JVM** (Java Virtual Machine). Same `.class` file runs on Windows, Linux, Mac.
- **Python** (the standard CPython) quietly compiles your `.py` into bytecode (`.pyc` files) and then interprets that bytecode.
- **C#** compiles to bytecode for the .NET runtime.

### JIT: making VMs fast

A **Just-In-Time (JIT) compiler** watches which parts of the bytecode run a lot and compiles *those* into real machine code while the program runs. The JVM, .NET, and modern JavaScript engines (like V8 in Chrome, 2008) all use JITs. This is why Java and JavaScript are much faster than a simple interpreter would be.

| Approach | Examples | Typical speed | Typical flexibility |
|---|---|---|---|
| Compiled to machine code | C, C++, Rust, Go | Fastest | Least portable binaries |
| Bytecode + VM + JIT | Java, C#, Kotlin, JavaScript (V8) | Fast | Portable |
| Bytecode + interpreter | Python (CPython), Ruby | Slower | Very easy to iterate |

(These are typical, not absolute. PyPy is a Python with a JIT; Python 3.13 added an experimental JIT. Language and implementation are different things.)

## 3. Typing: when does the language check your data types?

Every value has a **type**: integer, text (string), list, and so on.

**Static typing**: types are known and checked *before* the program runs, usually because you declare them.

```java
int count = 5;
count = "five";   // ❌ compile error: can't put text in an int
```

**Dynamic typing**: types are attached to values and checked *while* running.

```python
count = 5
count = "five"    # fine in Python; count now holds a string
```

| | Static (Java, C, C++, Go, Rust, TypeScript) | Dynamic (Python, JavaScript, Ruby) |
|---|---|---|
| Errors found | Earlier, at compile time | Later, at run time |
| Code to write | More (declarations) | Less, faster to start |
| Big teams, big codebases | Easier to keep safe and refactor | Needs more tests and discipline |
| Editor help (autocomplete) | Excellent | Good, better with type hints |

There's a related axis: **strong vs weak** typing. Python is dynamic but *strong*: `"5" + 3` is an error. JavaScript is dynamic and *weak*: `"5" + 3` quietly becomes `"53"`. Python added optional **type hints** (2015) and JavaScript got **TypeScript** (2012) precisely to bring static-typing benefits to dynamic languages.

## 4. Memory: who cleans up?

Programs constantly ask for memory to store data, and must give it back when done.

**Manual memory management** (C, and C++ by default): the programmer asks for memory (`malloc`) and must free it (`free`).

- ✅ Full control, no surprise pauses, very fast.
- ❌ Forget to free → **memory leak**. Free too early or twice → crashes and **security holes**. A large share of serious security bugs in big C/C++ codebases come from memory errors (Microsoft and Google have each reported figures around 70%).

**Garbage collection (GC)** (Java, Python, JavaScript, Go, C#): the runtime notices data nothing points to anymore and frees it automatically. LISP introduced this idea in 1959.

- ✅ Much safer and easier.
- ❌ Uses more memory, and the collector occasionally needs CPU time, which can cause small pauses.

**Ownership** (Rust, 2015): the compiler checks memory rules *before* running, so you get C-like speed without a garbage collector and without most memory bugs. The cost is a steeper learning curve.

## 5. Why C matters so much

C (1972) hit a sweet spot: high-level enough to be portable and readable, low-level enough to control memory and hardware directly. In 1973 Unix was rewritten in C, which proved an entire operating system could be written in a high-level language and moved to new machines.

Today, C or C++ sits underneath almost everything:

- Operating systems (Linux, Windows and macOS kernels are mostly C/C++)
- The Python interpreter itself (CPython is written in C)
- Databases, browsers, game engines
- The fast maths libraries that NumPy, PyTorch and TensorFlow call

This is the secret behind "Python is slow but Python runs AI": your Python code is a thin, friendly layer that calls into heavily optimised C, C++ and GPU (CUDA) code where the real number crunching happens.

## 6. Programming styles (paradigms)

Languages also differ in *how they ask you to think*:

- **Procedural**: a list of steps and functions (C, early Python scripts).
- **Object-oriented (OOP)**: bundle data and the functions that act on it into "objects" (Java, C++, Python classes). More in Lesson 9.
- **Functional**: build programs from functions that avoid changing data (LISP, Haskell; `map`/`filter`/`lambda` in Python and JavaScript).
- **Declarative**: describe *what* you want, not *how* (SQL in Lesson 11, HTML in Lesson 10).

Most modern languages mix several of these.

---

## Key terms

- **High-level language**: code closer to human thinking, translated for the machine
- **Compiler**: translates the whole program ahead of time
- **Interpreter**: executes code directly at run time
- **Bytecode / virtual machine**: chip-neutral instructions run by a software CPU
- **JIT**: compiles hot code to machine code during execution
- **Static vs dynamic typing**: type checks before vs during running
- **Garbage collection**: automatic memory clean-up
- **Paradigm**: a style of programming (procedural, OOP, functional, declarative)

## Check yourself

1. In one sentence each, what's the difference between a compiler and an interpreter?
2. Java code runs on Windows and Linux without recompiling. Why?
3. Give one advantage and one disadvantage of garbage collection.
4. If Python is slower than C, how do Python AI libraries run fast?

**Previous:** [Lesson 6](06-cpp-from-scratch.md) · **Next:** [Lesson 8: Operating systems](08-operating-systems.md)
