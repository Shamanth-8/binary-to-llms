# Lesson M4: Hands-on assembly: your first x86-64 programs

**Era:** x86 since 1978, x86-64 since 2003, still running your laptop today · **Time to read:** about 45 minutes, plus an hour of building

## What you'll learn

- The three things every assembly program works with: registers, memory and the stack
- How a program asks Linux to do things for it (system calls)
- How to write, assemble, link and run real x86-64 programs with NASM
- How loops, if/else and functions look when there is no `for`, `if` or `def`
- How to call your own assembly function from C
- How to step through a program one instruction at a time with gdb
- How to see the assembly that C turns into, with `gcc -S` and `objdump -d`

---

## 1. Before you start

Lesson 3 showed what assembly *is*. This lesson is where you actually write it. Everything here targets **x86-64 Linux** (Intel or AMD chip, running Linux). If you are on Windows, use WSL (Windows Subsystem for Linux). If you are on an Apple Silicon Mac, these exact programs will not run, because the chip speaks ARM, not x86 (Lesson 3, section 2); use a Linux cloud machine or a VM instead.

You need four tools. On Ubuntu:

```bash
sudo apt install nasm build-essential gdb
```

| Tool | What it does |
|---|---|
| `nasm` | The **assembler**: turns your `.asm` text into an object file (`.o`) of machine code |
| `ld` | The **linker**: turns one or more `.o` files into a program you can run |
| `gcc` | The C compiler. We use it to mix C and assembly, and to peek at what C becomes |
| `gdb` | The **debugger**: pause a program and look inside the CPU |

All code for this lesson is in [`code/04-assembly/`](../../../code/04-assembly/). Type the programs in yourself first. You learn far more from your own typos than from copying.

## 2. Registers, memory and the stack

An assembly program juggles three kinds of storage.

### Registers: the CPU's own tiny variables

A **register** is a storage slot inside the CPU itself. It is the fastest storage there is, and there are only a handful. On x86-64 each general-purpose register holds 64 bits (8 bytes).

| Register | Common job in this lesson |
|---|---|
| `rax` | Syscall number going in, return value coming out |
| `rdi` | 1st argument (to a syscall or a function) |
| `rsi` | 2nd argument |
| `rdx` | 3rd argument |
| `rbx` | A safe place to keep a value across syscalls |
| `rcx`, `r11` | Wiped by the `syscall` instruction, so don't keep anything there |
| `r8` to `r15` | Eight extra registers, added when x86 grew to 64 bits |
| `rsp` | **Stack pointer**: always points at the top of the stack |
| `rbp` | **Base pointer**: marks the start of the current function's stack area |
| `rip` | **Instruction pointer**: address of the next instruction. You never write to it directly |

You can also use the smaller pieces of a register. `eax` is the low 32 bits of `rax`, `ax` the low 16, and `al` the lowest 8 bits. You'll see `al` used when we store a single character.

### Memory: the big, slower storage

Memory (RAM) is a long row of numbered bytes. Each number is an **address**. In NASM, square brackets mean "the memory at this address":

```asm
mov  rax, msg        ; rax = the ADDRESS of msg
mov  al, [msg]       ; al  = the BYTE stored at that address
```

That difference, "the address" versus "what's stored there", is the whole idea of pointers. You'll meet it again in C (Lesson 5).

### The stack: memory for function calls

The **stack** is a region of memory used like a pile of plates: last in, first out. `push` puts a value on top, `pop` takes the top value off. On x86 the stack grows *downward*, toward smaller addresses, so `push` makes `rsp` smaller by 8.

```
higher addresses
  |   ...          |
  |   older value  |
  |   newest value | <- rsp points here (top of the stack)
  |                |    push: rsp goes down 8, value stored
lower addresses         pop:  value read, rsp goes up 8
```

## 3. Asking Linux for help: system calls

Your program can't draw on the screen or touch files by itself. Only the operating system kernel (Lesson 8) may talk to hardware. So a program asks the kernel with a **system call** (syscall).

On x86-64 Linux, the recipe is always the same:

1. Put the syscall's number in `rax`.
2. Put its arguments in `rdi`, `rsi`, `rdx` (then `r10`, `r8`, `r9` if needed).
3. Run the `syscall` instruction.
4. The result comes back in `rax`.

The two syscalls we need:

| Number in `rax` | Name | Arguments | C equivalent |
|---|---|---|---|
| 1 | `write` | `rdi` = file descriptor, `rsi` = address of bytes, `rdx` = how many bytes | `write(1, msg, 14);` |
| 60 | `exit` | `rdi` = exit code | `exit(0);` |

File descriptor 1 is **standard output** (your terminal). 0 is standard input and 2 is standard error.

## 4. Program 1: hello, world

```asm
; hello.asm - print "Hello, world!" and exit (Linux x86-64, NASM)

section .data
    msg     db  "Hello, world!", 10   ; the text, then 10 = newline
    msg_len equ $ - msg               ; length = here minus start of msg (14)

section .text
    global _start                     ; tell the linker where the program starts

_start:
    ; write(1, msg, msg_len)
    mov  rax, 1          ; syscall number 1 = write
    mov  rdi, 1          ; arg 1: file descriptor 1 = standard output
    mov  rsi, msg        ; arg 2: address of the text
    mov  rdx, msg_len    ; arg 3: how many bytes
    syscall              ; ask the Linux kernel to do it

    ; exit(0)
    mov  rax, 60         ; syscall number 60 = exit
    mov  rdi, 0          ; exit code 0 = success
    syscall
```

Reading it piece by piece:

- `section .data` holds data that exists when the program starts. `db` means "define bytes".
- `equ $ - msg` is a calculation done by the assembler: `$` means "the current address", so the difference is the length of the string. No counting by hand.
- `section .text` holds the instructions.
- `_start` is a **label**, a name for an address. The linker looks for `_start` as the first instruction to run.
- `mov rax, 1` copies the number 1 into `rax`. Note the order: destination first, then source.

Build and run it:

```bash
nasm -f elf64 hello.asm -o hello.o    # assemble: text -> machine code object file
ld hello.o -o hello                   # link: object file -> runnable program
./hello
```

```
Hello, world!
```

`-f elf64` tells NASM to produce **ELF**, the 64-bit file format Linux uses for programs. Check the size with `ls -l hello`: under 9 KB, and most of that is padding. A C hello world is about 16 KB and also loads the C library when it runs. You just talked to the kernel with nothing in between.

What happens if you delete the `exit` syscall? The CPU keeps running whatever bytes come after your code, and the program crashes with a "Segmentation fault". In assembly nothing stops automatically. You must leave on purpose.

## 5. Program 2: adding two numbers

```asm
; add.asm - add two numbers and return the answer as the exit code
section .text
    global _start

_start:
    mov  rax, 30         ; rax = 30
    mov  rbx, 12         ; rbx = 12
    add  rax, rbx        ; rax = rax + rbx = 42

    mov  rdi, rax        ; exit code = our answer
    mov  rax, 60         ; syscall 60 = exit
    syscall
```

```bash
nasm -f elf64 add.asm -o add.o && ld add.o -o add
./add ; echo $?
```

```
42
```

`echo $?` prints the exit code of the last program. That's a sneaky way to see a result without printing, but it only works for numbers 0 to 255.

Printing a number is harder than you'd think. The terminal shows **characters**, and the character `'7'` is not the number 7. In ASCII (Lesson 1), `'0'` is 48, `'1'` is 49, and so on. So to print a single digit, add 48:

```asm
    mov  rax, 3
    add  rax, 4              ; rax = 7 (a number, not a character)
    add  rax, '0'            ; '0' is 48 in ASCII, so 7 + 48 = 55 = '7'
    mov  [digit], al         ; store the low byte of rax into memory
```

The full program is `add_print.asm` and prints `3 + 4 = 7`. It stores the digit in a `.bss` section, which reserves empty memory (`resb 2` means "reserve 2 bytes"). Printing numbers with more than one digit needs a loop that divides by 10 repeatedly. That is the first exercise at the end.

## 6. Program 3: a loop that counts

Assembly has no `for` or `while`. You build loops from three things: a **label**, a **compare**, and a **jump**.

```asm
; count.asm - print 0 to 9, one per line
section .bss
    buf  resb 2                ; one digit + newline

section .text
    global _start

_start:
    mov  rbx, 0                ; rbx is our counter i = 0
.loop:
    mov  rax, rbx
    add  rax, '0'              ; turn the number into its character
    mov  [buf], al
    mov  byte [buf+1], 10      ; newline

    mov  rax, 1                ; write(1, buf, 2)
    mov  rdi, 1
    mov  rsi, buf
    mov  rdx, 2
    syscall

    inc  rbx                   ; i = i + 1
    cmp  rbx, 10               ; compare i with 10
    jl   .loop                 ; jump back if i < 10

    mov  rax, 60               ; exit(0)
    xor  rdi, rdi              ; xor a register with itself = 0
    syscall
```

The same thing in Python:

```python
for i in range(10):
    print(i)
```

Two details worth noticing:

- **Why `rbx` and not `rcx`?** The `syscall` instruction overwrites `rcx` and `r11`. If you kept your counter in `rcx`, it would be destroyed on every print and the loop would never end. This kind of rule is exactly what higher-level languages hide from you.
- `byte [buf+1]` tells NASM to write just 1 byte. Without `byte`, it wouldn't know whether you mean 1, 2, 4 or 8 bytes.

## 7. Program 4: if/else with compare and jump

`cmp a, b` works out `a - b`, throws the answer away, and keeps only some **flags**: was it zero? was it negative? Then a **conditional jump** reads those flags.

| Instruction | Jumps if | Python idea |
|---|---|---|
| `je` | equal | `==` |
| `jne` | not equal | `!=` |
| `jg` | greater (signed) | `>` |
| `jge` | greater or equal | `>=` |
| `jl` | less (signed) | `<` |
| `jle` | less or equal | `<=` |
| `jmp` | always | (no condition) |

```asm
; ifelse.asm - compare two numbers and print which is bigger
_start:
    mov  rax, 17               ; a
    mov  rbx, 25               ; b

    cmp  rax, rbx              ; compare a with b (sets the flags)
    jg   .a_bigger             ; jump if a > b

.b_bigger:                     ; the "else" branch
    mov  rsi, msg_b
    mov  rdx, msg_b_len
    jmp  .print                ; skip over the "if" branch

.a_bigger:                     ; the "if" branch
    mov  rsi, msg_a
    mov  rdx, msg_a_len

.print:                        ; both branches meet here
    mov  rax, 1
    mov  rdi, 1
    syscall
```

It prints `b is bigger (or equal)`. Change `17` to `40`, rebuild, and it prints `a is bigger`. Notice the shape: the "else" code comes first, falls through to a `jmp` that skips the "if" code, and both paths meet at `.print`. Every `if` you have ever written turns into this pattern.

## 8. Program 5: calling a function

A function in assembly is just a label you jump to with `call`, and leave with `ret`.

- `call print` pushes the **return address** (the address of the next instruction) onto the stack, then jumps to `print`.
- `ret` pops that address off the stack and jumps back to it.

```asm
; print(rsi = address, rdx = length)
print:
    push rbp                   ; save the caller's base pointer
    mov  rbp, rsp              ; set up our own stack frame
    mov  rax, 1                ; write(1, rsi, rdx)
    mov  rdi, 1
    syscall
    pop  rbp                   ; restore the caller's base pointer
    ret                        ; jump back to the instruction after "call"

_start:
    mov  rsi, line1
    mov  rdx, line1_len
    call print

    mov  rsi, line2
    mov  rdx, line2_len
    call print
```

Here is the stack while `print` is running:

```
higher addresses
  |  ...              |
  |  return address   |  <- pushed by "call print"
  |  caller's rbp     |  <- pushed by "push rbp";  rsp and rbp point here
lower addresses
```

The `push rbp` / `mov rbp, rsp` / `pop rbp` lines are the function's **prologue** and **epilogue**. This tiny function doesn't need them, but compilers add them so every function has a tidy **stack frame** that debuggers can walk back through. A "stack overflow" from endless recursion means this pile of return addresses ran out of room.

## 9. Calling assembly from C

Real projects almost never write whole programs in assembly. Instead they write one small hot function in assembly and call it from C. For that to work, both sides must agree on where arguments go. This agreement is the **calling convention**. Linux on x86-64 uses the **System V ABI**:

| What | Where |
|---|---|
| Arguments 1 to 6 (whole numbers and pointers) | `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9` |
| Return value | `rax` |
| Must be kept unchanged for the caller | `rbx`, `rbp`, `r12` to `r15` |
| Free to overwrite | `rax`, `rcx`, `rdx`, `rsi`, `rdi`, `r8` to `r11` |

So a C function `long add_numbers(long a, long b)` receives `a` in `rdi` and `b` in `rsi`, and must leave the answer in `rax`:

```asm
; add_numbers.asm
section .text
    global add_numbers         ; make the label visible to C

add_numbers:
    mov  rax, rdi        ; rax = a
    add  rax, rsi        ; rax = a + b
    ret                  ; C reads the answer from rax

section .note.GNU-stack noalloc noexec nowrite progbits
```

The last line just tells the linker this code doesn't need an executable stack. Without it, newer linkers print a warning.

```c
/* main.c */
#include <stdio.h>

long add_numbers(long a, long b);   /* declared here, defined in assembly */

int main(void) {
    printf("add_numbers(40, 2) = %ld\n", add_numbers(40, 2));
    printf("add_numbers(-7, 10) = %ld\n", add_numbers(-7, 10));
    return 0;
}
```

```bash
nasm -f elf64 add_numbers.asm -o add_numbers.o
gcc -Wall -Wextra main.c add_numbers.o -o call_from_c
./call_from_c
```

```
add_numbers(40, 2) = 42
add_numbers(-7, 10) = 3
```

This time we link with `gcc`, not `ld`, because the C side needs the C library (`printf`) and its own start-up code, which calls `main` for you. This is exactly how libraries like OpenBLAS, FFmpeg and the fast matrix kernels inside llama.cpp work: mostly C or C++, with hand-written assembly for the few loops where every nanosecond counts.

## 10. Looking inside with gdb

A debugger lets you freeze a program and look at the CPU. Assemble with debug info so gdb can show your source lines (the Makefile in the code folder does this for you):

```bash
nasm -f elf64 -g -F dwarf add.asm -o add.o && ld add.o -o add
gdb ./add
```

A real session:

```
(gdb) break _start
Breakpoint 1 at 0x401000: file add.asm, line 9.
(gdb) run
Breakpoint 1, _start () at add.asm:9
9	    mov  rax, 30         ; rax = 30
(gdb) stepi
10	    mov  rbx, 12         ; rbx = 12
(gdb) stepi
11	    add  rax, rbx        ; rax = rax + rbx = 42
(gdb) stepi
13	    mov  rdi, rax        ; exit code = our answer
(gdb) info registers rax rbx
rax            0x2a                42
rbx            0xc                 12
```

`0x2a` is 42 in hexadecimal (Lesson 1). Useful commands:

| Command | What it does |
|---|---|
| `break _start` | Pause when this label is reached |
| `run` | Start the program |
| `stepi` (or `si`) | Run exactly one instruction |
| `info registers` | Show all registers (`info registers rax` for one) |
| `x/14c &msg` | Examine 14 bytes of memory at `msg`, shown as characters |
| `layout asm` then `layout regs` | Split screen: code above, registers live below |
| `continue` | Run until the next breakpoint or the end |
| `quit` | Leave gdb |

Try `x/14c &msg` on `hello`. You'll see `72 'H' 101 'e' 108 'l' ...` ending with `10 '\n'`: your string, byte by byte, exactly as Lesson 1 said text is stored.

## 11. What does C turn into?

Now flip it around. Write C, and ask the compiler to show you its assembly.

```c
/* square.c */
int square(int x) {
    return x * x;
}
```

```bash
gcc -O0 -S -masm=intel square.c -o square.s     # -S: stop after making assembly
```

The `square` function in `square.s` (cleaned up a little):

```asm
square:
    push    rbp
    mov     rbp, rsp
    mov     DWORD PTR -4[rbp], edi    ; store x on the stack
    mov     eax, DWORD PTR -4[rbp]    ; load it back into eax
    imul    eax, eax                  ; eax = x * x
    pop     rbp
    ret
```

You can read this now. `x` arrives in `edi` (the 32-bit part of `rdi`, because `int` is 32 bits), the answer leaves in `eax`, and there is the same prologue and epilogue you wrote by hand. `-masm=intel` asks for the same Intel style as NASM; without it gcc uses the older AT&T style, where the order of operands is reversed.

Now turn on optimisation with `-O2`:

```asm
square:
    imul    edi, edi
    mov     eax, edi
    ret
```

Three instructions. Even better, in `main` the compiler noticed that `square(1) + square(2) + square(3)` is always 14, so the loop disappears and the program just prints the number 14. This is why people stopped writing assembly by hand: the compiler is very good at it.

To see the actual bytes in a finished program, **disassemble** it:

```bash
gcc square.c -o square
objdump -d -M intel square
```

```
0000000000001149 <square>:
    1149:   f3 0f 1e fa      endbr64
    114d:   55               push   rbp
    114e:   48 89 e5         mov    rbp,rsp
    1151:   89 7d fc         mov    DWORD PTR [rbp-0x4],edi
    1154:   8b 45 fc         mov    eax,DWORD PTR [rbp-0x4]
    1157:   0f af c0         imul   eax,eax
    115a:   5d               pop    rbp
    115b:   c3               ret
```

The middle column is the real machine code, in hex: `55` is `push rbp`, `c3` is `ret`. This is the exact view security researchers and malware analysts use when they reverse-engineer a program without its source. (`endbr64` is a security marker that newer Intel chips use to block some attacks. You can ignore it.)

## 12. Assembly ideas mapped to C and Python

| Assembly idea | C | Python |
|---|---|---|
| Register (`rax`) | a local variable the compiler keeps in a register | a local variable |
| Memory label (`msg db ...`) | a global variable or string literal | a module-level variable |
| `[address]` | `*pointer` | (hidden from you) |
| Label + `cmp` + `jl` back | `for` / `while` loop | `for i in range(...)` |
| `cmp` + `jg` + `jmp` | `if (a > b) {...} else {...}` | `if a > b: ... else: ...` |
| `call` / `ret` | calling a function / `return` | calling a function / `return` |
| `push` / `pop`, stack frame | local variables and the call stack | the frames in a traceback |
| `rdi`, `rsi` ... `rax` | function arguments and return value | function arguments and return value |
| `syscall` | `write()`, `exit()` from the C library | `print()`, `sys.exit()` (which call C, which does the syscall) |
| `section .bss` / `resb` | `char buf[2];` | `bytearray(2)` |
| Hand-written `.asm` function | `extern` function called from C | a C extension module (Lesson 6, pybind11) |

---

## Build along

Everything in this lesson is in [`code/04-assembly/`](../../../code/04-assembly/), with a README listing the exact commands and expected output for each file. Run `make` there to build all of it, or build each one by hand the first time so the steps stick:

1. `hello.asm`, then `add.asm` and `add_print.asm`
2. `count.asm` and `ifelse.asm`
3. `func.asm`
4. `add_numbers.asm` with `main.c`
5. `square.c` with `make asm-listing` and `objdump -d -M intel square`

Open each one in gdb at least once and `stepi` through it while watching the registers.

## Key terms

- **Register**: a tiny, very fast storage slot inside the CPU (`rax`, `rdi`, `rsp` ...)
- **Address / `[ ]`**: a byte's number in memory / "the value stored at this address"
- **Stack, `push`, `pop`, `rsp`**: last-in-first-out memory for function calls, and the register pointing at its top
- **System call (syscall)**: a request from a program to the operating system kernel
- **Assembler (NASM)** and **linker (`ld`)**: text to object file, object files to program
- **ELF**: the file format of Linux programs and object files
- **Label**: a name for an address, used for jumps and data
- **Flags / conditional jump**: results of `cmp`, read by `je`, `jg`, `jl` and friends
- **Calling convention (System V ABI)**: the agreed rules for where arguments and return values go
- **Stack frame / prologue / epilogue**: a function's own area of the stack, and the code that sets it up and tears it down
- **Debugger (gdb)**, **disassembler (`objdump -d`)**

## Check yourself

1. Which registers hold the syscall number and the first three arguments for a Linux syscall on x86-64?
2. In `count.asm`, why is the counter kept in `rbx` and not `rcx`?
3. What exactly do `call` and `ret` do with the stack?
4. Why did `gcc -O2` make the `square` function shorter, and what happened to the loop in `main`?

## Try this next

1. **Print a two-digit number.** Change `add_print.asm` to add 30 and 12 and print `42`. Hint: `div` divides `rdx:rax` by a register, leaving the quotient in `rax` and the remainder in `rdx`. Divide by 10 to get each digit.
2. **Sum 1 to 100.** Write a loop that adds 1 to 100 into `rax`, and return the answer as the exit code with `% 256` in mind (5050 mod 256 = 186, so `echo $?` should print 186). Check it with gdb.
3. **Max of three in C and assembly.** Write `long max3(long a, long b, long c)` in assembly using `cmp` and jumps, call it from C, then write the same function in C and compare your version with `gcc -O2 -S -masm=intel`. Look for the `cmov` instruction: a "conditional move" that avoids jumping at all.

**Previous:** [Lesson 3](03-machine-code-and-assembly.md) · **Next:** [Lesson 5: C from scratch: the language under everything](05-c-from-scratch.md)
