# Lesson M3: Talking to the machine (machine code and assembly)

**Era:** late 1940s to 1950s · **Time to read:** about 20 minutes

## What you'll learn

- What "machine code" is
- What an instruction set is, and why your phone and laptop speak different ones
- What assembly language is and what it looks like
- Why almost nobody writes assembly today, and the few places people still do

---

## 1. Machine code: the CPU's only language

In Lesson 2 you saw that the CPU fetches instructions from memory. Each instruction is just a bit pattern, for example:

```
10110000 01100001
```

On an Intel/AMD (x86) processor, that pattern means "put the number 97 into the register called AL". The first byte says *what to do* (the **opcode**), the second gives *what to do it with* (the **operand**).

This raw stream of bits is **machine code**. It is the only thing a CPU truly understands. Every program you have ever run, whether written in Python, Java or anything else, ends up as machine code (or is run by a program that is itself machine code).

## 2. Instruction sets (ISAs)

Each family of processors has its own vocabulary of instructions, called an **Instruction Set Architecture (ISA)**. Common ones:

| ISA | Where you find it |
|---|---|
| **x86-64** (Intel, AMD) | Most Windows laptops, desktops, many servers |
| **ARM** | Almost every phone, Apple's M-series Macs, many newer servers and laptops |
| **RISC-V** | Open, free-to-use ISA (2010s), growing in chips and education |

Machine code for one ISA is gibberish to another. That's why an app compiled for an Intel PC won't run directly on an ARM phone. Keep this in mind: it's a big reason **Java** (Lesson 9) and **Python** (Lesson 7) were designed to run on a middle layer instead of directly on the chip.

Two design styles you'll hear about:

- **CISC** (Complex Instruction Set): many powerful instructions, some doing a lot in one step. x86 is the classic example.
- **RISC** (Reduced Instruction Set): fewer, simpler instructions that each run very fast. ARM and RISC-V follow this style. Simple instructions also tend to use less power, which is why phones use ARM.

## 3. Assembly: machine code with names

Writing raw bits is slow and almost guaranteed to go wrong. So very early on (late 1940s; Kathleen Booth is often credited with one of the first assembly languages, around 1947), people replaced bit patterns with short words called **mnemonics**:

```asm
mov  al, 97      ; put 97 into register AL
add  al, 3       ; add 3 → AL now holds 100
```

That's **assembly language**. A program called an **assembler** translates each line, almost one-to-one, into machine code.

### A slightly bigger example

Adding the numbers 1 to 10 in x86-64 assembly (simplified):

```asm
    mov  rax, 0        ; total = 0
    mov  rcx, 1        ; i = 1
loop_start:
    add  rax, rcx      ; total = total + i
    inc  rcx           ; i = i + 1
    cmp  rcx, 11       ; compare i with 11
    jne  loop_start    ; if i != 11, jump back
    ; rax now holds 55
```

The same thing in Python:

```python
total = sum(range(1, 11))
```

You can see both the power and the pain. Assembly gives you total control: every register and every jump is yours. But you must manage everything by hand, and the code only works on one ISA.

## 4. Key ideas assembly teaches you

Even if you never write it, assembly explains things you'll meet in every language:

- **Registers and memory addresses.** Variables are really just named places in memory.
- **Jumps.** `if`, `for` and `while` in every language become compare-and-jump instructions underneath.
- **The stack.** When one function calls another, the CPU saves where to come back to on a region of memory called the **stack**. A "stack overflow" error means a program called functions so deeply (often by endless recursion) that this region ran out.
- **Pointers.** A value can be the *address* of other data. C (Lesson 5) exposes this directly; Python and Java hide it.

## 5. Where assembly is still used

Almost nobody writes whole programs in assembly now, because compilers (next lesson) usually produce code as good or better, far faster. But it still shows up in:

- **Very low-level code**: the first instructions a computer runs when it boots, parts of operating system kernels.
- **Tiny devices**: some microcontrollers with very little memory.
- **Performance hot spots**: hand-tuned maths routines, video codecs, and some of the kernels that make AI run fast on GPUs.
- **Security and reverse engineering**: reading the machine code of a program to find bugs or malware.

## 6. The big lesson: layers of abstraction

Computing history is a story of **abstraction**: hiding messy detail behind a simpler interface so people can think about bigger problems.

```
Your idea
  ↓
Python / Java / JavaScript code      ← Lesson 7 onward
  ↓
Compiler or interpreter
  ↓
Assembly / machine code              ← this lesson
  ↓
CPU instructions → logic gates       ← Lesson 2
  ↓
Transistors switching 0 and 1        ← Lesson 1
```

Each layer lets you ignore the ones below it most of the time. An LLM writing code for you in 2026 is simply the newest layer on top of this stack.

---

## Key terms

- **Machine code**: raw binary instructions the CPU executes
- **Opcode / operand**: the "what to do" and "with what" parts of an instruction
- **ISA**: the instruction vocabulary of a processor family (x86-64, ARM, RISC-V)
- **RISC vs CISC**: simple-and-fast instructions vs rich-and-complex ones
- **Assembly**: human-readable names for machine instructions
- **Assembler**: translates assembly to machine code
- **Stack**: memory region that tracks function calls

## Check yourself

1. Why can't an app built for an x86 laptop run directly on an ARM phone?
2. What does an `if` statement turn into at the machine level?
3. Name two places assembly is still written today.
4. In your own words, what is "abstraction"?

**Previous:** [Lesson 2](02-logic-gates-and-the-cpu.md) · **Next:** [Lesson 4: Hands-on assembly: your first x86-64 programs](04-hands-on-assembly.md)
