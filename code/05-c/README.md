# Code for Lesson 5: C from scratch

You need `gcc` and `make` (on Ubuntu: `sudo apt install build-essential`). `valgrind` is optional (`sudo apt install valgrind`). On macOS, `clang` works the same way: swap `gcc` for `clang`.

## Build everything

```bash
make            # builds all numbered examples plus the bug demo
make clean      # removes binaries and notes.txt
```

Or build one file by hand, always with warnings on:

```bash
gcc -std=c17 -Wall -Wextra -g 07_pointers.c -o 07_pointers
./07_pointers
```

## The files

| File | Topic | Run | What you should see |
|---|---|---|---|
| `01_hello.c` | first program | `./01_hello` | `Hello, world!` |
| `02_sizes.c` | types and `sizeof` | `./02_sizes` | a table: char 1, int 4, long 8, pointer 8 ... |
| `03_input.c` | `scanf` | `echo "17 5" \| ./03_input` | `17 + 5 = 22`, `17 / 5 = 3`, `3.40` |
| `04_control.c` | if/else, for, while, switch | `./04_control` | `Grade: A`, two loops, `Wednesday` |
| `05_functions.c` | functions, recursion, pass by value | `./05_functions` | `factorial(10) = 3628800`, value stays 5 |
| `06_arrays_strings.c` | arrays, strings, `'\0'` | `./06_arrays_strings` | `strlen = 4, sizeof = 5` and `Namaskara, Sham` |
| `07_pointers.c` | `&`, `*`, swap, pointer maths | `./07_pointers` | addresses (they change every run) and `a = 2, b = 1` |
| `08_malloc.c` | `malloc`, `realloc`, `free` | `./08_malloc` | `1 4 9 ... 100` |
| `09_structs.c` | `struct`, `->` | `./09_structs` | three students, `sizeof(Student) = 40` |
| `10_fileio.c` | `fopen`, `fprintf`, `fscanf` | `./10_fileio` | writes `notes.txt`, reads it back, `average = 85.67` |
| `11_bugs.c` | buffer overflow, off-by-one, use-after-free | `make bugs` then `./bugs overflow`, `./bugs offbyone`, `./bugs uaf` | an AddressSanitizer report for each (this is the point!) |

## Build-along project: `grades/`

A command-line grade book split into three files (`main.c`, `grades.c`, `grades.h`) with a Makefile. Data is saved to `grades.txt`.

```bash
cd grades
make
./grades add Asha 88
./grades add Meera 95
./grades add Kiran 58
./grades list
./grades stats
./grades remove Kiran
cat grades.txt
```

Bug hunting (use ASan or valgrind, not both on the same binary):

```bash
make asan && ./grades list                          # AddressSanitizer build
make clean && make                                  # normal build again
valgrind --leak-check=full ./grades stats            # memory checker (if installed)
```

All examples were built with `-Wall -Wextra` (no warnings) and run on Ubuntu 24.04 with GCC 13.3.
