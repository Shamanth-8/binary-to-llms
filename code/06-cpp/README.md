# Code for Lesson 6: C++ from scratch

You need `g++` and `make` (on Ubuntu: `sudo apt install build-essential`). Every file uses the C++17 standard. On macOS, `clang++` works the same way.

## Build everything

```bash
make            # builds every numbered example
make clean      # removes binaries and bank_log.txt
```

Or one at a time:

```bash
g++ -std=c++17 -Wall -Wextra -g 04_classes_raii.cpp -o 04_classes_raii
./04_classes_raii
```

## The files

| File | Topic | What you should see |
|---|---|---|
| `01_hello.cpp` | `iostream`, `std::string` | `Hello, C++!` and `Hi Sham, welcome to 2026.` |
| `02_strings_vectors.cpp` | `std::string`, `std::vector`, `at()` bounds check | `Shamanth Patel has 14 characters`, `average 83.6`, the out_of_range message |
| `03_references.cpp` | references, `const&` | `score = 60`, `a = 2, b = 1`, `average = 80` |
| `04_classes_raii.cpp` | classes, constructor, destructor, RAII | `Sham has Rs 1300`, then destructors running in reverse order; writes `bank_log.txt` |
| `05_inheritance.cpp` | inheritance, `virtual`, `override` | areas of a circle, rectangle and square, `total area = 19.1416` |
| `06_templates.cpp` | function and class templates | `biggest int: 95`, `biggest string: Ravi` |
| `07_stl.cpp` | `sort`, `accumulate`, `map`, `unordered_map`, `set` | sorted list, `sum = 215`, `'to' appears 2 times`, `set: 1 3 5` |
| `08_smart_pointers.cpp` | `unique_ptr`, `shared_ptr` | `load` and `free` messages, owner counts 2, 3, 1 |
| `09_lambdas.cpp` | lambdas, captures, `std::function` | students sorted by marks, `3 of 4 passed` |
| `pybind_example.cpp` | calling C++ from Python | **Not built by the Makefile.** Needs `pip install pybind11`; the build command is in the file's comments. Not tested here. |

## Build-along project: `inventory/`

A shop inventory with two classes (`Item`, `Inventory`), a `std::vector`, STL algorithms and a save file (`inventory.txt`).

```bash
cd inventory
make
./inventory add pen 50 10
./inventory add notebook 20 45.5
./inventory add eraser 3 5
./inventory sell notebook 4
./inventory list
./inventory low          # items with fewer than 5 in stock
./inventory value        # Total stock value: Rs ...
cat inventory.txt
```

`make asan` builds it with AddressSanitizer for bug hunting.

All examples (except `pybind_example.cpp`) were built with `-Wall -Wextra` (no warnings) and run on Ubuntu 24.04 with GCC 13.3.
