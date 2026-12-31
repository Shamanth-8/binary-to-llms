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

This page is a complete course. You need no other page and no earlier knowledge. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### From text to a running program

A computer's chip cannot read C. A **compiler** is a program that translates your file into the numbers the chip understands. You write, you compile, you run.

1. Get a compiler. Linux: install `gcc`. Mac: type `xcode-select --install` in the Terminal. Windows: install WSL (type `wsl --install` in PowerShell), then `sudo apt install gcc` inside it.
2. Save this as `hello.c`:

```c
#include <stdio.h>

int main(void) {
    printf("Hello\n");
    return 0;
}
```
```text
Hello
```

3. In the terminal, in the same folder, type `gcc -Wall -Wextra hello.c -o hello`. This makes a new file, `hello`.
4. Run it with `./hello`.

Line by line: `#include <stdio.h>` brings in the instructions for printing. `main` is where every C program starts. The curly brackets hold its instructions, and each one ends with a semicolon. `\n` means "new line". `return 0` tells the system that all went well.

`-Wall -Wextra` asks for warnings. In C, treat every warning as an error: the compiler often sees the bug before you do.

#### Values and names

A **variable** is a named box in memory. In C you must say what kind of value it holds, because the kind decides how big the box is.

> **Real-life example:** Think of numbered lockers in a station. `int` books four lockers in a row, `char` books one. The name is the note in your pocket that says which locker is yours.

```c
int price = 40;
double rate = 0.18;
char grade = 'A';
int total = price * 3;
price = 99;
printf("%d %.2f %c\n", total, rate, grade);
printf("%d %.1f\n", 7 / 2, 7 / 2.0);
```
```text
120 0.18 A
3 3.5
```

(From here on, short pieces like this one go inside `main`.)

`printf` prints a pattern. Each `%` mark is a gap to fill from the list behind it: `%d` a whole number, `%f` a decimal (`%.2f` with two places), `%c` one letter, `%s` text.

Two whole numbers divide to a whole number, and the rest is thrown away. To get 3.5, one side must be a decimal.

**Predict:** `int x; printf("%d\n", x);` What is printed? *(Answer: nobody knows. C does not clean the box before giving it to you, so it holds whatever was there. The rules allow anything at all to happen. Always give a first value: `int x = 0;`.)*

#### Choices and loops

```c
for (int i = 1; i <= 15; i++) {
    if (i % 15 == 0) {
        printf("FizzBuzz\n");
    } else if (i % 5 == 0) {
        printf("Buzz ");
    } else if (i % 3 == 0) {
        printf("Fizz ");
    } else {
        printf("%d ", i);
    }
}
```
```text
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz
```

The `for` line has three parts: start at 1, go on while `i <= 15`, add one after each round. `%` between two numbers gives the remainder, so `i % 5 == 0` means "divides by 5". `while (test) { ... }` repeats as long as the test is true.

Compare with `==`. One `=` stores a value, and `if (x = 5)` stores 5 and then counts as true. With `-Wall` the compiler warns you.

**Predict:** why is 15 tested first? *(Answer: 15 also divides by 5 and by 3. The first true branch wins, so the most special case must come first.)*

#### Functions

A **function** is a named piece of work. You state the type of what goes in and of what comes out.

```c
#include <stdio.h>

int largest(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

void add_one(int n) {
    n = n + 1;
}

int main(void) {
    int x = 5;
    add_one(x);
    printf("%d %d\n", largest(3, 8), x);
    return 0;
}
```
```text
8 5
```

`void` means "nothing". `x` is still 5, because a function gets a **copy** of each value. The next two lessons show how to let a function change the original.

#### Arrays and text

An **array** is a row of boxes of the same kind. Counting starts at 0.

```c
int marks[3] = {72, 95, 40};
int sum = 0;
for (int i = 0; i < 3; i++) {
    sum += marks[i];
}
char name[] = "Asha";
printf("%d %s %zu %zu\n", sum, name, strlen(name), sizeof name);
```
```text
207 Asha 4 5
```

C has no real text type. A **string** is an array of `char` that ends with a hidden zero, written `'\0'`. So "Asha" needs 5 boxes: 4 letters and the end mark. `strlen` (from `<string.h>`) counts up to that mark.

C does not check positions. `marks[3]` does not exist, but C will read or write whatever lies there. This mistake, called a **buffer overflow**, has caused some of the worst security holes in history.

**Predict:** the loop says `i <= 3` instead of `i < 3`. What happens? *(Answer: it reads a fourth box that is not yours. You may get a wrong sum, a crash, or the right answer today and a wrong one tomorrow.)*

**You are ready for level 2 when** you can write, without looking, a function that finds the largest number in an array.

#### Theory recap

C is small and close to the machine: you control memory directly. Operating systems, databases and embedded devices are written in it. Learn types, `printf`, `if` and loops, functions and arrays first.

### Level 2: Confident

#### Pointers

Every box in memory has an address, like a house number. A **pointer** is a variable that holds an address. `&x` is "the address of x", and `*p` is "what is at the address in p".

```c
#include <stdio.h>

void add_one(int *p) {
    *p = *p + 1;
}

int main(void) {
    int x = 5;
    add_one(&x);
    int *p = &x;
    *p *= 10;
    printf("%d\n", x);
    return 0;
}
```
```text
60
```

The function got a copy of the address, and through it reached the real `x`. That is why `scanf("%d", &x)` needs the `&`: it has to know where to put the number.

> **Real-life example:** Give a friend a photo of your room and they can paint on the photo. Give them your address and they can paint the room.

An array used in an expression turns into a pointer to its first box, and `a[i]` means `*(a + i)`. So a function that receives an array does not know its length. Pass the length too.

**Predict:** `int *p = NULL; *p = 3;` What happens? *(Answer: `NULL` means "no address". Writing there normally stops the program with "Segmentation fault". Check a pointer before you follow it if it may be NULL.)*

#### Structs

A `struct` groups values that belong together.

```c
#include <stdio.h>

typedef struct {
    char title[32];
    int pages;
} Book;

void tear_out(Book *b, int pages) {
    b->pages -= pages;
}

int main(void) {
    Book b = {"Binary", 40};
    tear_out(&b, 2);
    printf("%s %d\n", b.title, b.pages);
    return 0;
}
```
```text
Binary 38
```

Use a dot on the struct itself and `->` on a pointer to one.

#### Memory you ask for yourself

Ordinary variables live on the **stack** and vanish when their function ends. If you need memory that lives longer, or whose size you learn only while running, ask for it on the **heap** with `malloc`, and give it back with `free`.

```c
int n = 5;
int *squares = malloc(n * sizeof *squares);
if (squares == NULL) {
    fprintf(stderr, "out of memory\n");
    return 1;
}
for (int i = 0; i < n; i++) {
    squares[i] = i * i;
}
printf("%d\n", squares[4]);
free(squares);
```
```text
16
```

There are four classic mistakes: forgetting `free` (a leak), using memory after `free`, freeing twice, and writing past the end. For each `malloc`, decide at once who frees it, and write that in a comment.

**Predict:** a function returns the address of its own local array. Is that all right? *(Answer: no. The array is gone when the function ends, and the address points at memory that will be reused. Return `malloc`ed memory, or let the caller pass the array in.)*

#### Several files and make

Put declarations in a header (`stack.h`) and the code in `stack.c`. Others write `#include "stack.h"`. A `Makefile` rebuilds only what changed. The line under the target must start with a real Tab character.

```makefile
CFLAGS = -std=c17 -Wall -Wextra -g -fsanitize=address,undefined

app: main.o stack.o
	$(CC) $(CFLAGS) $^ -o $@

main.o stack.o: stack.h
```

`$^` means all the inputs and `$@` the target.

#### Theory recap

Learn **pointers** (variables that hold memory addresses), strings as arrays of characters, `struct`, header files, and compiling with `gcc -Wall`. Allocate memory with `malloc` and always `free` it.

#### Another program to read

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

### Level 3: Advanced

#### Let tools find the bugs

`-fsanitize=address,undefined` builds checks into your program. When you write past an array or use freed memory, it stops at that line and tells you where the memory came from. Use it for every test run. `gdb ./app` lets you stop and look around, and `valgrind ./app` finds leaks without rebuilding.

#### Undefined behaviour

The C standard leaves some actions without any meaning: reading past an array, overflowing an `int`, using a freed pointer. The compiler may **assume they never happen**, and it builds on that.

```c
#include <limits.h>
#include <stdio.h>

int add_would_overflow(int a, int b) {
    return (b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b);
}

int main(void) {
    printf("%d %d\n", add_would_overflow(INT_MAX, 1), add_would_overflow(2, 3));
    unsigned int u = 0;
    u = u - 1;
    printf("%d\n", u == UINT_MAX);
    return 0;
}
```
```text
1 0
1
```

The tempting test `if (a + 1 < a)` is useless. Signed overflow "cannot happen", so the compiler may delete the test. Check **before** you add, as above. Unsigned numbers are different: they are defined to wrap around.

**Predict:** a program prints the right answer with `-O0` and a wrong one with `-O2`. Is the compiler broken? *(Answer: almost never. The program very likely has undefined behaviour, and the optimiser used it.)*

#### Threads

Several threads share the same memory. If two touch the same variable at once and one writes, you have a **data race**, which is also undefined behaviour. A **mutex** lets one thread in at a time.

```c
#include <pthread.h>
#include <stdio.h>

static long count = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *work(void *unused) {
    (void)unused;
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&lock);
        count++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t t[4];
    for (int i = 0; i < 4; i++) pthread_create(&t[i], NULL, work, NULL);
    for (int i = 0; i < 4; i++) pthread_join(t[i], NULL);
    printf("%ld\n", count);
    return 0;
}
```
```text
400000
```

Without the lock the total is usually lower. `count++` is really three steps (read, add, write), and two threads can read the same old value. Build with `-pthread`, and look for races with `-fsanitize=thread`.

#### Talking to the system

`open`, `read`, `write` and `close` are **system calls**: requests to the operating system. They can fail or do only part of the job. `write` may write fewer bytes than you asked, so real code calls it in a loop and checks every result. When a call returns -1, `perror("open")` explains why.

#### Theory recap

Advanced C: dynamic data structures, function pointers, the preprocessor, undefined behaviour and how to avoid it, debugging with gdb and sanitizers, and build systems (make).

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### What memory really looks like

In your head, threads take turns on one memory. Real chips have store buffers and several caches, and compilers reorder your code, so two threads can see the same writes in different orders. The C11 **memory model** says what you may rely on. A `release` write that is seen by an `acquire` read guarantees that everything written before the first is visible after the second. This pair is enough to hand over data without a lock. `relaxed` promises only that the one variable is not torn. `seq_cst`, the default, gives a single order that all threads agree on, at some cost.

The model still has a known hole. It has trouble ruling out values that appear "out of thin air", where two threads each justify the other's guess. Several repairs have been published, and none is in the standard yet.

#### What does a pointer mean?

It looks like a number, but optimisers also track **where it came from**, its provenance. Two pointers can hold the same address and still not be interchangeable, because one was made from an object that has been freed. How exactly this should work when pointers are turned into integers and back is still argued about, with real effects on real compilers.

#### Making old C safer

- **Find bugs:** static analysers read the code without running it, and fuzzers throw millions of odd inputs at it. Analysers miss nothing only if they accept false alarms (Rice's theorem says no tool can be perfect).
- **Limit the damage:** random memory layout, stack canaries, and hardware such as CHERI, where a pointer carries its bounds and permissions and the chip checks each use.
- **Prove it:** seL4 is an operating system kernel in C with a machine-checked proof that it matches its specification. CompCert is a C compiler with a proof that translation keeps the meaning.
- **Replace parts:** new modules in Rust next to the old C, with care at the border.

#### Open questions to work on

- How much of an old C program can be translated to a safe language automatically, and what must a person decide?
- How much speed would we really lose if signed overflow were defined?
- Which bugs do sanitizers and fuzzers leave behind?

**A master's-size project:** Rewrite one part of a small C program in a safer style and measure bugs found, speed and size. Choose the part before you look for its bugs, use the same fuzzing time on both versions, and report what the change cost you in hours.

#### Theory recap

Memory models and concurrency, writing kernels and drivers, compiler optimisation effects and secure C (see M5).

## Project: count the words in a file, step by step

You will build a small version of a real Unix tool: it reads text and prints the most common words. On the way you write your own hash table. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: read one word.** A word is a run of letters. Read one character at a time with `fgetc`, which returns `EOF` at the end of the file. What do you do with a word longer than your array?

<details><summary>Show step 1</summary>

```c
#include <ctype.h>
#include <stdio.h>

int read_word(FILE *in, char *word, size_t size) {
    int c;
    while ((c = fgetc(in)) != EOF && !isalpha(c)) { }
    size_t n = 0;
    for (; c != EOF && isalpha(c); c = fgetc(in)) {
        if (n + 1 < size) word[n++] = (char)tolower(c);
    }
    word[n] = '\0';
    return n > 0;
}

int main(void) {
    FILE *f = tmpfile();
    if (f == NULL) return 1;
    fputs("To be, or NOT", f);
    rewind(f);
    char w[4];
    while (read_word(f, w, sizeof w)) printf("[%s]", w);
    printf("\n");
    fclose(f);
    return 0;
}
```
```text
[to][be][or][not]
```

`c` is an `int`, not a `char`, because `EOF` must be different from every possible character. Letters that do not fit are dropped, and there is always room for the end mark.

</details>

**Step 2: count with a hash table.** Searching a list for each word gets slow. A **hash** turns a word into a number that picks one of many short lists. Which struct do you need for one entry in such a list?

<details><summary>Show step 2</summary>

```c
typedef struct Entry {
    char *word;
    int count;
    struct Entry *next;
} Entry;
Entry e = {"to", 1, NULL};
printf("%s %d %s\n", e.word, e.count, e.next == NULL ? "end" : "more");
```
```text
to 1 end
```

`next` points to the following entry in the same list, or is NULL at the end.

</details>

**Step 3: sort and print.** Copy pointers to all entries into one array and use `qsort`. In what order should two words with the same count appear, so that the output is always the same?

<details><summary>Show the whole program</summary>

```c
#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BUCKETS 1024

typedef struct Entry {
    char *word;
    int count;
    struct Entry *next;
} Entry;

static Entry *table[BUCKETS];
static size_t entries = 0;

static void *must(void *p) {
    if (p == NULL) {
        fprintf(stderr, "out of memory\n");
        exit(1);
    }
    return p;
}

static unsigned hash(const char *s) {
    unsigned h = 2166136261u;
    for (; *s; s++) h = (h ^ (unsigned char)*s) * 16777619u;
    return h % BUCKETS;
}

static void count_word(const char *word) {
    unsigned b = hash(word);
    for (Entry *e = table[b]; e != NULL; e = e->next) {
        if (strcmp(e->word, word) == 0) {
            e->count++;
            return;
        }
    }
    Entry *e = must(malloc(sizeof *e));
    e->word = must(malloc(strlen(word) + 1));
    strcpy(e->word, word);
    e->count = 1;
    e->next = table[b];
    table[b] = e;
    entries++;
}

static int read_word(FILE *in, char *word, size_t size) {
    int c;
    while ((c = fgetc(in)) != EOF && !isalpha(c)) { }
    size_t n = 0;
    for (; c != EOF && isalpha(c); c = fgetc(in)) {
        if (n + 1 < size) word[n++] = (char)tolower(c);
    }
    word[n] = '\0';
    return n > 0;
}

static int by_count(const void *a, const void *b) {
    const Entry *x = *(Entry *const *)a, *y = *(Entry *const *)b;
    if (x->count != y->count) return x->count < y->count ? 1 : -1;
    return strcmp(x->word, y->word);
}

int main(int argc, char **argv) {
    FILE *in;
    if (argc > 1) {
        in = fopen(argv[1], "r");
    } else {
        in = tmpfile();
        if (in != NULL) {
            fputs("To be, or not to be: that is the question. To be!", in);
            rewind(in);
        }
    }
    if (in == NULL) {
        perror("open");
        return 1;
    }

    char word[64];
    while (read_word(in, word, sizeof word)) count_word(word);
    fclose(in);

    Entry **all = must(malloc((entries + 1) * sizeof *all));
    size_t n = 0;
    for (int b = 0; b < BUCKETS; b++) {
        for (Entry *e = table[b]; e != NULL; e = e->next) all[n++] = e;
    }
    qsort(all, n, sizeof *all, by_count);
    for (size_t i = 0; i < n && i < 4; i++) printf("%3d %s\n", all[i]->count, all[i]->word);

    for (size_t i = 0; i < n; i++) {
        free(all[i]->word);
        free(all[i]);
    }
    free(all);
    return 0;
}
```
```text
  3 be
  3 to
  1 is
  1 not
```

Run it on a real file with `./words book.txt`. With no file name it counts a sample sentence. Notice that every `malloc` has its `free`.

</details>

**Step 4: make it yours.**

1. Beginner: let the user choose how many words to show.
2. Confident: split it into `table.h`, `table.c` and `main.c` with a Makefile.
3. Advanced: let the table grow when it gets full, and measure the time on a large book before and after.
4. Master's: fuzz `read_word` with random bytes for an hour under the sanitizers. Write down what you find, or argue why there is nothing to find.

## Test yourself

```tutor
# Compile and run -> from-text-to-a-running-program
? What does `gcc hello.c -o hello` do?
* It translates the file and makes a program called `hello`
- It runs `hello.c`
- It checks the file for mistakes only
~ Does anything appear on the screen from your program after this command?
! Compiling and running are two steps. `./hello` runs it.
? What is `7 / 2` in C?
= 3
~ Both are whole numbers. What type is the answer?
! Whole number division drops the rest.
? What is in `int x;` before you store anything?
* Nobody knows
- 0
- NULL
~ Does C clean a box before giving it to you?
! It holds leftovers, and reading it is a bug.
# Arrays and text -> arrays-and-text
? `int a[5];` What is the last valid position?
= 4
~ Where does counting start?
! Positions run from 0 to 4.
? How many bytes does the string "cat" need?
= 4
~ How does C know where the text ends?
! Three letters and the end mark `'\0'`.
? You write to `a[5]` in an array of 5. What does C promise?
* Nothing at all
- An error message
- The write is ignored
~ Does C check positions while running?
! It is undefined behaviour: silent damage, a crash or nothing visible.
# Pointers -> pointers
? `int x = 5; int *p = &x; *p = 9;` What is `x`?
= 9
~ What does `*p` stand for when `p` holds the address of `x`?
! Writing to `*p` writes to `x` itself.
? Why does `scanf("%d", &n)` need the `&`?
* `scanf` must know where to store the number
- It makes reading faster
- `n` is a string
~ A function gets copies. What would it do with a copy of `n`?
! With the address it can reach the real `n`.
? `int a[4]`, `int *p = a;` Which is the same as `p[2]`?
* `*(p + 2)`
- `*p + 2`
- `&p + 2`
~ Do you move the address first, or read first?
! Move two boxes on, then read. `*p + 2` reads the first box and adds 2.
# Memory -> memory-you-ask-for-yourself
? What must follow every successful `malloc`, sooner or later?
= free || free() || a free
~ Who gives the memory back?
! One `free` for each `malloc`, neither zero nor two.
? What is wrong here?
| char *name(void) {
|     char s[10] = "Asha";
|     return s;
| }
* `s` is gone when the function ends
- The array is too small
- `return` needs `&s`
~ Where does a local array live, and for how long?
! The address points at memory that will be reused.
? `int *a = malloc(10);` How many `int` values surely fit, if an `int` has 4 bytes?
= 2 || two
~ `malloc` counts bytes, not items.
! Ten bytes hold two whole ints. Write `malloc(10 * sizeof *a)`.
# Undefined behaviour -> undefined-behaviour
? What happens when an `unsigned int` 0 has 1 subtracted?
* It wraps to the largest value
- It becomes -1
- It is undefined behaviour
~ Can an unsigned number be negative? Is its wrapping defined?
! Unsigned arithmetic is defined to wrap around.
? Why may a compiler delete `if (x + 1 < x)` for an `int`?
* It may assume that signed overflow never happens
- The test is always true
- It is too slow
~ When could the test be true? Is that case allowed?
! Only overflow makes it true, and overflow has no meaning in C.
? Right with `-O0`, wrong with `-O2`. What do you suspect first?
* Undefined behaviour in the program
- A compiler bug
- Broken memory chips
~ What does the optimiser build on?
! It uses the promise that undefined things never happen. Run the sanitizers.
# Threads and memory order -> threads
? Why can two threads doing `count++` lose an update?
* It is read, add and write, and both may read the same old value
- `++` is not allowed in threads
- Each thread has its own `count`
~ How many steps is `count++` for the chip?
! The steps can mix. A mutex or an atomic variable keeps them together.
? Which tool option looks for data races?
* `-fsanitize=thread`
- `-Wall`
- `-O2`
~ Races happen while running. Which option adds checks to the running program?
! ThreadSanitizer watches memory accesses while the program runs.
? What does an `acquire` read guarantee after it sees a `release` write?
* Everything written before the release is visible
- No other thread is running
- All variables are now atomic
~ Think of handing over a parcel. What must be inside before you hand it over?
! The pair orders the earlier writes before the later reads.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The development of the C language](https://doi.org/10.1145/154766.155580) (Ritchie, 1993). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *The C Programming Language* (Kernighan and Ritchie, first published 1978). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [C reference](https://en.cppreference.com/w/c) (cppreference). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
