---
name: "Assembly"
year: 1947
by: "Kathleen Booth and other early pioneers"
shelf: "Close to the machine"
typing: "untyped"
runs: "assembled straight to machine code"
files: ".asm, .s"
books: [M3, M4]
order: 1
---

The thinnest possible layer over the CPU: one line of text for one machine instruction.

## What it is

Every CPU only understands numbers. Assembly gives each of those numbers a short name, such as mov, add and jmp, so a person can write them. There is a different assembly language for each family of CPU: x86-64 in most laptops and servers, ARM in phones, RISC-V in newer open designs.

> **Real-life example:** When your laptop starts, some of the very first instructions it runs were written in assembly, because nothing else is ready yet.

## A first taste

```asm
section .data
msg: db "Hello, library!", 10
len: equ $ - msg

section .text
global _start
_start:
    mov rax, 1        ; system call 1: write
    mov rdi, 1        ; to the screen
    mov rsi, msg
    mov rdx, len
    syscall
    mov rax, 60       ; system call 60: exit
    xor rdi, rdi
    syscall
```

To run it:

```bash
nasm -felf64 hello.asm && ld hello.o -o hello && ./hello
```

## Good at

- Total control over the CPU
- Reading what a compiler really produced
- Tiny, very fast routines in video codecs and cryptography

## Watch out for

- Long and slow to write
- Code for one CPU family does not run on another

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Print a message, then add two numbers and return the answer as the exit code.

### Level 2: Confident

- Registers, jumps and the stack
- Call a C function
- Step through code in a debugger

### Level 3: Advanced

- Vector instructions
- Read what a compiler produces
- Measure cycles

### Level 4: Master's level

- Processor internals
- Code generation
- Timing attacks and defences

**A master's-size project:** Beat a compiler on one small loop, explain why you could, and show when you cannot.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. *Computer Systems: A Programmer's Perspective* (Bryant and O'Hallaron, first published 2002). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
2. [Spectre Attacks: Exploiting Speculative Execution](https://arxiv.org/abs/1801.01203) (Kocher and others, 2019). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
