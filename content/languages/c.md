---
name: "C"
year: 1972
by: "Dennis Ritchie at Bell Labs"
shelf: "Close to the machine"
typing: "static, weak"
runs: "compiled to machine code"
files: ".c, .h"
books: [M5, C2, T10, T11]
order: 2
---

The small, sharp language underneath operating systems and most other languages.

## What it is

C was made to write the Unix operating system without writing it all in assembly. It gives you variables, functions and direct access to memory through pointers, and almost nothing else. That smallness is why nearly every computer ever sold can run C.

> **Real-life example:** Linux, the engine inside Python, and the software in many washing machines and cars are written in C.

## A first taste

```c
#include <stdio.h>

int main(void) {
    int shelves[3] = {12, 30, 7};
    int total = 0;
    for (int i = 0; i < 3; i++) {
        total += shelves[i];
    }
    printf("Hello, library! %d books\n", total);
    return 0;
}
```

To run it:

```bash
gcc -Wall hello.c -o hello && ./hello
```

## Good at

- Speed and small programs
- Direct control of memory and hardware
- Runs on almost any chip

## Watch out for

- You manage memory yourself, so mistakes can crash the program or open security holes
- Very little built in for text or lists

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A program that reads numbers from a file and prints the smallest, largest and average.

### Level 2: Confident

- Use pointers, arrays and structs
- Free every piece of memory you ask for
- Split a program into several files

### Level 3: Advanced

- Find memory errors with sanitizers
- Undefined behaviour and why it bites
- Threads and system calls

### Level 4: Master's level

- The C memory model
- Static analysis
- Safer designs for old C code

**A master's-size project:** Rewrite one part of a small C program in a safer style and measure bugs found, speed and size.

## Learn it, level by level

**1. Beginner.** C is small and close to the machine: you control memory directly. Operating systems, databases and embedded devices are written in it. Learn types, `printf`, `if` and loops, functions and arrays first.

**2. Confident.** Learn **pointers** (variables that hold memory addresses), strings as arrays of characters, `struct`, header files, and compiling with `gcc -Wall`. Allocate memory with `malloc` and always `free` it.

**3. Advanced.** Advanced C: dynamic data structures, function pointers, the preprocessor, undefined behaviour and how to avoid it, debugging with gdb and sanitizers, and build systems (make).

**4. Master's level.** Master's level: memory models and concurrency, writing kernels and drivers, compiler optimisation effects and secure C (see M5).

## See it in code

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {            /* a linked list node */
    char name[16];
    struct Node *next;
} Node;

Node *push(Node *head, const char *name) {
    Node *n = malloc(sizeof *n);           /* ask for memory */
    if (!n) { perror("malloc"); exit(1); }
    strncpy(n->name, name, sizeof n->name - 1);
    n->name[sizeof n->name - 1] = '\0';
    n->next = head;
    return n;
}

int main(void) {
    const char *stops[] = {"Majestic", "Indiranagar", "Whitefield"};
    Node *head = NULL;
    for (int i = 0; i < 3; i++) head = push(head, stops[i]);

    for (Node *p = head; p; p = p->next)
        printf("%s at address %p\n", p->name, (void *)p);

    while (head) {                          /* give every byte back */
        Node *next = head->next;
        free(head);
        head = next;
    }
    puts("all memory freed");
    return 0;
}
```

**What you should see:** Three stops printed in reverse order with the memory address where each lives, then every node freed. Pointers and manual memory are what make C fast and what make it dangerous.

```text
Whitefield at address 0x555a2a64b2e0
Indiranagar at address 0x555a2a64b2c0
Majestic at address 0x555a2a64b2a0
all memory freed
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The development of the C language](https://doi.org/10.1145/154766.155580) (Ritchie, 1993). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *The C Programming Language* (Kernighan and Ritchie, first published 1978). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [C reference](https://en.cppreference.com/w/c) (cppreference). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
