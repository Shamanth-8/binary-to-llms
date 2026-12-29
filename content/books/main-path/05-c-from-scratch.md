# Lesson M5: C from scratch: the language under everything

**Era:** 1972 to today · **Time to read:** about 60 minutes, plus a couple of hours of building

## What you'll learn

- Where C came from and why it still runs most of the world's software
- What really happens when you compile: preprocess, compile, assemble, link
- Types and their sizes, `printf` and `scanf`, control flow and functions
- Arrays, and why a C string is just an array of characters
- **Pointers**, explained slowly with memory pictures
- Asking for memory with `malloc` and giving it back with `free`
- Structs, file I/O, header files, multi-file projects and Makefiles
- The classic C bugs, and the tools that catch them
- Build along: a command-line grade book that saves to a file

---

## 1. A short history

In 1969 Ken Thompson and Dennis Ritchie at **Bell Labs** started writing an operating system called **Unix**, first in assembly. Assembly ties you to one machine (Lesson 4), so Thompson made a small language called **B**, based on an older one called BCPL. Ritchie added types and other features to B, and around **1972** called the result **C**.

In **1973** they rewrote most of the Unix kernel in C, a bold move when operating systems were "supposed" to be assembly. Now Unix could move to a new computer by rewriting a small part and recompiling the rest, which is how it spread to universities everywhere.

| Year | Milestone |
|---|---|
| 1972 | C created by Dennis Ritchie at Bell Labs |
| 1973 | Unix kernel rewritten in C |
| 1978 | *The C Programming Language* by Brian Kernighan and Dennis Ritchie ("K&R"), the book everyone learned from |
| 1989 | **ANSI C** (C89), the first official standard; ISO adopted it in 1990 (C90) |
| 1999 | C99: `//` comments, `bool`, `int32_t`, declare variables anywhere |
| 2011, 2018 | C11 and C17: threads, small fixes |
| 2024 | C23: `true`/`false` and `nullptr` as keywords, `#embed`, and more |

Today C runs the **Linux kernel** (and so Android and most servers), **CPython** (the Python you use is a C program), **SQLite**, Git, Redis, most embedded devices from washing machines to car brakes, and the low-level parts of NumPy and PyTorch. When people say "C is the language under everything", they mean it literally.

## 2. Your first program, and the compile pipeline

```c
/* 01_hello.c */
#include <stdio.h>      /* gives us printf */

int main(void) {        /* every C program starts in main */
    printf("Hello, world!\n");
    return 0;           /* 0 tells the operating system "all good" */
}
```

```bash
gcc -Wall -Wextra 01_hello.c -o 01_hello
./01_hello
```

That one `gcc` command actually runs four steps. You can stop after each one and look:

```
01_hello.c  --preprocess-->  expanded C  --compile-->  01_hello.s  --assemble-->  01_hello.o  --link-->  01_hello
            (gcc -E)                     (gcc -S)       assembly     (gcc -c)      machine code             program
```

| Step | Command to stop there | What it does |
|---|---|---|
| **Preprocess** | `gcc -E 01_hello.c` | Handles lines starting with `#`. `#include <stdio.h>` pastes in the whole header file. Our 7-line file becomes about 820 lines |
| **Compile** | `gcc -S 01_hello.c` | Turns C into assembly (`01_hello.s`), exactly like Lesson 4, section 11 |
| **Assemble** | `gcc -c 01_hello.c` | Turns assembly into an object file of machine code (`01_hello.o`) |
| **Link** | `gcc 01_hello.o -o 01_hello` | Joins object files with the C library so `printf` actually exists |

A fun discovery: run `nm 01_hello.o` and you'll see the object file needs `puts`, not `printf`. The compiler noticed you were printing a plain string ending in a newline and swapped in the simpler function. Compilers do clever things behind your back all the time.

**Always compile with `-Wall -Wextra`.** These switch on warnings. A warning is the compiler saying "this is legal C, but it's probably a bug". Treat every warning as an error until you know better.

## 3. Variables, types and sizes

Python works out types for you at run time. C wants you to say the type of every variable up front (**static typing**, Lesson 7), because it needs to know how many bytes to reserve.

```c
char   letter = 'A';
int    age = 21;
long   big = 8000000000L;
float  cgpa = 7.6f;
double pi = 3.141592653589793;
bool   graduating = true;        /* needs #include <stdbool.h> before C23 */
int32_t exactly_32_bits = -5;    /* needs #include <stdint.h> */
```

`sizeof` tells you how many bytes a type uses. Output of `02_sizes.c` on a 64-bit Linux machine:

| Type | Bytes | Holds | `printf` code |
|---|---|---|---|
| `char` | 1 | one character (really a small number: `'A'` is 65) | `%c` (or `%d` for the number) |
| `int` | 4 | whole numbers, about ±2.1 billion | `%d` |
| `long` | 8 | bigger whole numbers | `%ld` |
| `float` | 4 | decimals, about 7 digits of accuracy | `%f` |
| `double` | 8 | decimals, about 15 digits of accuracy | `%f` (`%.2f` for 2 places) |
| `bool` | 1 | `true` (1) or `false` (0) | `%d` |
| `int32_t` | 4 | exactly 32 bits on every machine | `%d` |
| any pointer (`int *`) | 8 | a memory address | `%p` |
| result of `sizeof` | 8 | a size (`size_t`) | `%zu` |

The sizes of `int` and `long` are *not* fixed by the C standard. On 64-bit Windows, `long` is 4 bytes, not 8. When the exact size matters (file formats, network protocols, hardware), use `int32_t`, `uint8_t` and friends from `<stdint.h>`.

Unlike Python, C numbers can **overflow**. A Python int grows forever; a C `int` that goes past about 2.1 billion wraps around or does something undefined. Remember this when you count things like bytes or users.

## 4. Printing and reading: printf and scanf

```c
int a, b;
printf("Enter two whole numbers: ");
if (scanf("%d %d", &a, &b) != 2) {           /* scanf returns how many it read */
    printf("That was not two numbers.\n");
    return 1;
}
printf("%d / %d = %d (whole-number division)\n", a, b, a / b);
printf("%d / %d = %.2f (as decimals)\n", a, b, (double)a / b);
```

```bash
echo "17 5" | ./03_input
```

```
Enter two whole numbers: 17 + 5 = 22
17 / 5 = 3 (whole-number division)
17 / 5 = 3.40 (as decimals)
```

Two things to notice:

- **`17 / 5` is `3`**, like Python's `17 // 5`. Dividing two `int`s throws away the remainder. Convert one side to `double` with a **cast** `(double)a` to get decimals.
- **The `&` before `a` and `b`.** `scanf` needs to *write into* your variables, so you hand it their addresses. That's a pointer, and section 8 explains it properly.

## 5. Control flow

This part feels familiar. The differences from Python: conditions go in brackets, blocks use `{ }` instead of indentation, and every statement ends in `;`.

```c
if (marks >= 90) {
    printf("Grade: O\n");
} else if (marks >= 70) {
    printf("Grade: A\n");
} else {
    printf("Grade: B or below\n");
}

for (int i = 1; i <= 5; i++) {      /* start; keep going while; step */
    printf("%d ", i);
}

int n = 10;
while (n > 0) {
    printf("%d ", n);
    n -= 3;
}

switch (day) {
    case 1:  printf("Monday\n");    break;
    case 3:  printf("Wednesday\n"); break;
    default: printf("Some other day\n");
}
```

C has no `True`/`False` in the Python sense: `0` means false and anything else means true. Forgetting `break` in a `switch` makes the code "fall through" into the next case, a classic bug. The full program is `04_control.c`.

## 6. Functions

```c
int add(int a, int b);              /* prototype: "this function exists" */

int main(void) {
    printf("add(2, 3) = %d\n", add(2, 3));
    return 0;
}

int add(int a, int b) {             /* definition: the actual code */
    return a + b;
}
```

C reads files top to bottom, so a function must be declared before it is used. The **prototype** line does that, and later in this lesson prototypes move into header files.

C always **passes a copy** of each argument. In `05_functions.c`, `try_to_change(value)` sets its own `x` to 999, but `value` back in `main` is still 5. To let a function change your variable, you pass its address. That brings us to arrays, strings, and then pointers.

## 7. Arrays and strings

An **array** is a fixed number of values of one type, stored side by side in memory:

```c
int marks[5] = {88, 92, 75, 64, 99};
int count = sizeof(marks) / sizeof(marks[0]);   /* 20 bytes / 4 bytes = 5 */
```

Valid indexes are `0` to `4`. C does **not** check. `marks[5]` or `marks[1000]` compiles happily and reads or writes whatever memory happens to be there. Python would raise `IndexError`; C just carries on. Keep that in mind for section 13.

C has no string type. A **string is an array of `char` that ends with a zero byte**, written `'\0'` (the "null terminator"):

```c
char name[] = "Sham";
```

```
 index:    0     1     2     3     4
        +-----+-----+-----+-----+-----+
 name:  | 'S' | 'h' | 'a' | 'm' | '\0'|
        +-----+-----+-----+-----+-----+
          83   104    97   109    0     <- the actual bytes (ASCII)
```

So `strlen(name)` is 4 (characters before the `\0`) but `sizeof(name)` is 5 (bytes of storage). Every string function walks along until it hits that `\0`. If it's missing, it keeps walking into whatever comes next in memory.

Useful functions from `<string.h>`:

| Function | Does | Python equivalent |
|---|---|---|
| `strlen(s)` | length | `len(s)` |
| `strcpy(dst, src)` | copy (no size check!) | `dst = src` |
| `strncat(dst, src, n)` | append at most `n` chars | `dst += src` |
| `strcmp(a, b)` | 0 if equal | `a == b` |
| `snprintf(buf, size, ...)` | safe formatted write | f-string |

Never compare strings with `==`. That compares two *addresses*, not the text. Use `strcmp(a, b) == 0`.

## 8. Pointers, slowly

This is the part people find hard, so let's go one step at a time.

**Step 1: every variable lives at an address.** Memory is a long row of numbered bytes. When you write `int x = 10;` the compiler picks 4 bytes somewhere and remembers where.

```
 address:  ...  1000  1001  1002  1003  ...
                +-----------------------+
 x:             |          10           |      (4 bytes, starting at 1000)
                +-----------------------+
```

(Real addresses are big numbers like `0x7ffdbeaf0c14`; 1000 is just easier to read.)

**Step 2: `&x` means "the address of x".** So `&x` is 1000.

**Step 3: a pointer is a variable that holds an address.**

```c
int x = 10;
int *p = &x;     /* p is a "pointer to int", holding the address of x */
```

```
        +----------+                 +----------+
   p:   |   1000   |  -------------> |    10    |   x  (at address 1000)
        +----------+                 +----------+
   (p lives at its own address,
    say 2000, and is 8 bytes)
```

**Step 4: `*p` means "follow the pointer".** `*p` is the `int` stored at address 1000, which is `x` itself. Reading `*p` gives 10. Writing `*p = 25;` changes `x` to 25.

Two uses of `*` that confuse everyone: in a declaration (`int *p`) it means "p is a pointer"; in an expression (`*p = 25`) it means "the thing p points to".

Output of `07_pointers.c`:

```
x        = 10
&x       = 0x7ffdbeaf0c14  (where x lives)
p        = 0x7ffdbeaf0c14  (same address)
*p       = 10  (follow the pointer)
after *p = 25, x = 25
```

**Step 5: why bother? So functions can change your variables.**

```c
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int a = 1, b = 2;
swap(&a, &b);          /* hand over the addresses */
/* now a = 2, b = 1 */
```

The function still gets copies, but copies of *addresses*. Following a copied address still leads to the original variable. This is also why `scanf` needs `&a`.

**Step 6: pointers and arrays.** An array's name acts like a pointer to its first element, and adding 1 to a pointer moves it forward by one *element*, not one byte:

```c
int nums[3] = {100, 200, 300};
int *q = nums;                     /* same as &nums[0] */
/* nums[1] and *(q + 1) are the same thing: 200 */
```

```
        q          q+1        q+2
        |          |          |
        v          v          v
     +------+   +------+   +------+
     | 100  |   | 200  |   | 300  |      each int is 4 bytes, so
     +------+   +------+   +------+      q+1 is 4 bytes after q
```

In fact `nums[i]` is defined as `*(nums + i)`. That's all array indexing is.

**Step 7: NULL.** A pointer that points nowhere is set to `NULL`. Following a NULL pointer (`*p` when `p` is `NULL`) crashes with "Segmentation fault". Always check pointers that might be NULL before using them.

Python has pointers too (every variable is a reference to an object); it just never lets you see or do maths on the address, which removes a whole family of bugs (section 13).

## 9. Memory you ask for: malloc and free

So far every variable lived on the **stack** (Lesson 4): created when a function starts, gone when it returns, and the size must be known in advance. When you need memory whose size you only know at run time, or that must outlive a function, you ask the **heap** for it.

```c
int n = 5;
int *squares = malloc(n * sizeof(int));     /* room for 5 ints */
if (squares == NULL) {                      /* malloc can fail */
    printf("out of memory\n");
    return 1;
}
for (int i = 0; i < n; i++) squares[i] = (i + 1) * (i + 1);

int *bigger = realloc(squares, 2 * n * sizeof(int));   /* grow it */
if (bigger == NULL) { free(squares); return 1; }
squares = bigger;
/* ... use all 10 slots ... */

free(squares);       /* give it back: every malloc needs exactly one free */
squares = NULL;      /* so we can't accidentally use it again */
```

| | Stack | Heap |
|---|---|---|
| How you get it | declare a variable | `malloc` |
| How it goes away | automatically when the function returns | only when you call `free` |
| Size | fixed when you write the code | chosen at run time |
| Speed | very fast | slower |
| Typical bug | returning the address of a local variable | forgetting `free` (leak), or using memory after `free` |

This is what Python's garbage collector does for you, and what C++ smart pointers (Lesson 6) and Rust's ownership rules automate.

## 10. Structs: grouping data

A **struct** bundles related values into one type, like a Python class with only attributes:

```c
typedef struct {
    char name[32];
    int  roll;
    float cgpa;
} Student;

void bump_cgpa(Student *s, float amount) {
    s->cgpa += amount;           /* s->cgpa is short for (*s).cgpa */
}

Student a = {"Asha", 1, 8.2f};
bump_cgpa(&a, 0.3f);
printf("%s %.1f\n", a.name, a.cgpa);   /* use . on a struct, -> on a pointer to one */
```

Passing `&a` instead of `a` avoids copying the whole struct and lets the function change it. `09_structs.c` reports `sizeof(Student) = 40`: 32 + 4 + 4 bytes.

## 11. Reading and writing files

```c
FILE *f = fopen("notes.txt", "w");     /* "w" write, "r" read, "a" append */
if (f == NULL) { perror("fopen"); return 1; }
fprintf(f, "Asha 88\n");
fclose(f);

f = fopen("notes.txt", "r");
char name[32];
int marks;
while (fscanf(f, "%31s %d", name, &marks) == 2) {   /* %31s: never more than 31 chars */
    printf("read: %s has %d\n", name, marks);
}
fclose(f);
```

`perror` prints the reason a call failed ("No such file or directory"). The `31` in `%31s` stops a long word from overflowing `name`. Leaving it out is a real security hole. Python's `with open(...)` closes files for you; in C, closing is your job.

## 12. Header files, multi-file projects and Makefiles

Real C programs are split across many files. The pattern:

- **`grades.h`** (header): types and function prototypes. The "menu".
- **`grades.c`**: the actual code for those functions. The "kitchen".
- **`main.c`**: uses them, after `#include "grades.h"`.

```c
/* grades.h */
#ifndef GRADES_H          /* include guard: only paste this file in once */
#define GRADES_H

typedef struct { char name[32]; int marks; } Student;
int  gb_add(GradeBook *gb, const char *name, int marks);
void gb_print(const GradeBook *gb);
/* ... */
#endif
```

Each `.c` file compiles separately into its own `.o`, then the linker joins them:

```bash
gcc -Wall -Wextra -c main.c        # -> main.o
gcc -Wall -Wextra -c grades.c      # -> grades.o
gcc main.o grades.o -o grades      # link
```

Typing that every time gets old, and for a project with 500 files you only want to recompile what changed. **`make`** does both. A **Makefile** lists each target, what it depends on, and the command to build it:

```make
CC = gcc
CFLAGS = -std=c17 -Wall -Wextra -g
OBJS = main.o grades.o

grades: $(OBJS)
	$(CC) $(CFLAGS) $(OBJS) -o grades

main.o: main.c grades.h
	$(CC) $(CFLAGS) -c main.c

grades.o: grades.c grades.h
	$(CC) $(CFLAGS) -c grades.c

clean:
	rm -f $(OBJS) grades
```

Command lines must start with a **Tab**, not spaces (make's most famous trap). Edit only `grades.c` and `make` rebuilds just `grades.o` and relinks; edit `grades.h` and both rebuild. Bigger projects generate Makefiles with CMake or Meson, but the idea is the same.

## 13. Common bugs, and the tools that catch them

C trusts you completely. These are the bugs that trust costs:

| Bug | What happens | Example |
|---|---|---|
| **Buffer overflow** | writing past the end of an array, over other data | `strcpy` of 20 chars into an 8-byte buffer |
| **Off-by-one** | loop runs one step too far | `for (i = 0; i <= 5; i++)` on a 5-element array |
| **Use-after-free** | using heap memory after `free` | `free(p); printf("%d", *p);` |
| **Memory leak** | `malloc` without `free`; memory use grows forever | forgetting `free` in a loop |
| **Uninitialised variable** | reading a variable before setting it gives junk | `int total; total += 5;` |
| **NULL dereference** | following a NULL pointer crashes | not checking what `malloc` or `fopen` returned |

The scary part: these bugs often **don't crash**. The program seems to work, then fails a week later, or lets an attacker take over. Buffer overflows powered the 1988 Morris worm, one of the first internet worms. Heartbleed (2014), a missing length check in OpenSSL, leaked passwords from a large share of the web's servers. Microsoft and Google have each reported that about 70% of their serious security bugs are memory-safety bugs like these. That is the main reason Rust exists, and why governments now encourage memory-safe languages.

`11_bugs.c` contains three of these bugs on purpose. Your tools:

**1. Compiler warnings.** `-Wall -Wextra` catches many mistakes before you run anything. GCC 12 and newer even spot simple use-after-free cases. (`11_bugs.c` hides its use-after-free behind a helper function so you can see the runtime tool catch it.)

**2. AddressSanitizer (ASan).** Add `-fsanitize=address` and the compiler adds checks around every memory access:

```bash
gcc -Wall -Wextra -g -fsanitize=address 11_bugs.c -o bugs
./bugs offbyone
```

```
==3818==ERROR: AddressSanitizer: heap-buffer-overflow on address 0x503000000054
WRITE of size 4 at 0x503000000054 thread T0
    #0 0x561a75d6c3a6 in off_by_one /tmp/build-c/11_bugs.c:26
    #1 0x561a75d6c5bc in main /tmp/build-c/11_bugs.c:52
0x503000000054 is located 0 bytes after 20-byte region [0x503000000040,0x503000000054)
```

Read it slowly: a 4-byte write, just past the end of a 20-byte block (5 ints), in `off_by_one` at line 26. That points straight at the `<=`. Try `./bugs overflow` and `./bugs uaf` too. Build with ASan whenever you test C code.

**3. Valgrind.** Runs your normal program inside a checker. Slower than ASan, but needs no recompiling, and it's great at finding leaks:

```bash
valgrind --leak-check=full ./grades stats
```

Use one or the other on a given program: an ASan build won't run under Valgrind.

## 14. C next to Python

| Idea | C | Python |
|---|---|---|
| Run it | compile, then run the program | run the source directly |
| Types | declared, fixed (`int x`) | worked out at run time |
| Integer size | fixed, can overflow | grows as needed |
| Strings | `char` array ending in `'\0'` | `str` object |
| Lists | fixed arrays, or `malloc` and `realloc` | `list` grows itself |
| Memory | `malloc` and `free` by hand | garbage collector |
| Out-of-bounds index | no check, undefined behaviour | `IndexError` |
| Errors | return codes (`-1`, `NULL`) | exceptions |
| Speed | very fast, close to the machine | slower, but its fast libraries are written in C |

---

## Build along

All code is in [`code/05-c/`](../../../code/05-c/). Its README lists every file with the command to run it and the output you should see. Work through `01_hello.c` to `10_fileio.c` in order, then break things with `11_bugs.c` and ASan.

Then build the project in [`code/05-c/grades/`](../../../code/05-c/grades/): a command-line grade book split into `main.c`, `grades.c` and `grades.h`, built with a Makefile, and saved to `grades.txt`. It uses almost everything in this lesson: structs, a heap array that doubles with `realloc`, pointers to structs, string handling, `strtol` for safe number parsing, and file I/O.

```bash
cd code/05-c/grades
make
./grades add Asha 88
./grades add Ravi 74
./grades add Meera 95
./grades add Kiran 58
./grades list
./grades stats
./grades remove Ravi
cat grades.txt
```

```
#   Name            Marks Grade
1   Asha               88     A
2   Ravi               74     B
3   Meera              95     O
4   Kiran              58     D
Students: 4
Average:  78.75
Highest:  Meera (95)
Lowest:   Kiran (58)
```

Read `gb_add` in `grades.c` closely: it's a hand-made Python `list.append`, growing capacity 4, 8, 16 ... as needed.

## Key terms

- **Preprocessor / compiler / assembler / linker**, **object file (`.o`)**
- **Static typing**, **`sizeof`**, **cast**, **integer overflow**
- **Format specifier** (`%d`, `%f`, `%s`, `%p`, `%zu`)
- **Prototype**, **pass by value**
- **Array**, **null terminator (`'\0'`)**
- **Pointer**, **address-of (`&`)**, **dereference (`*`)**, **pointer arithmetic**, **NULL**
- **Stack vs heap**, **`malloc` / `realloc` / `free`**, **memory leak**
- **Struct**, **`->`**
- **Header file**, **include guard**, **Makefile**
- **Buffer overflow**, **off-by-one**, **use-after-free**, **undefined behaviour**
- **AddressSanitizer**, **Valgrind**

## Check yourself

1. Name the four steps `gcc` runs to turn `hello.c` into a program, and the flag that stops after each of the first three.
2. Why does `char name[] = "Sham";` have a `sizeof` of 5 but a `strlen` of 4?
3. If `int x = 10; int *p = &x;`, what are `p`, `*p` and `&p`? What does `*p = 3;` do?
4. Why is a buffer overflow more dangerous in C than an out-of-range index in Python, and which compiler flag helps you catch it while testing?

## Try this next

1. **Reverse a string in place.** Write `void reverse(char *s)` using two pointers, one at the start and one just before the `'\0'`, swapping as they move towards each other. Test it on `"Bangalore"`.
2. **Add an `edit` command** to the grade book: `./grades edit Asha 91` changes Asha's marks and saves. Add the prototype to `grades.h`, the code to `grades.c`, and the command to `main.c`, then run `make` and watch which files rebuild.
3. **Find the leak.** Delete the `gb_free(&gb);` line in `grades/main.c`, rebuild, and run `valgrind --leak-check=full ./grades list`. Read the "definitely lost" line, then put the fix back.

**Previous:** [Lesson 4](04-hands-on-assembly.md) · **Next:** [Lesson 6: C++ from scratch: C with superpowers](06-cpp-from-scratch.md)
