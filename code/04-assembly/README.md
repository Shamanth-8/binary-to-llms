# Code for Lesson 4: Hands-on assembly

All examples are for **x86-64 Linux** and use **NASM** syntax (Intel style). They will not run on an ARM Mac or on Windows without a Linux VM or WSL.

You need: `nasm`, `ld` (from binutils), `gcc`, `gdb`, `make`. On Ubuntu: `sudo apt install nasm build-essential gdb`.

## Build everything

```bash
make            # builds every program below
make clean      # removes .o files and binaries
```

## The files

| File | What it shows | Build and run by hand | Expected output |
|---|---|---|---|
| `hello.asm` | `write` and `exit` syscalls | `nasm -f elf64 hello.asm -o hello.o && ld hello.o -o hello && ./hello` | `Hello, world!` |
| `add.asm` | `mov` and `add` with registers | `nasm -f elf64 add.asm -o add.o && ld add.o -o add && ./add; echo $?` | `42` |
| `add_print.asm` | turning a number into a character, `.bss` memory | `nasm -f elf64 add_print.asm -o add_print.o && ld add_print.o -o add_print && ./add_print` | `3 + 4 = 7` |
| `count.asm` | a loop with `inc`, `cmp`, `jl` | `nasm -f elf64 count.asm -o count.o && ld count.o -o count && ./count` | `0` to `9`, one per line |
| `ifelse.asm` | if/else with `cmp`, `jg`, `jmp` | `nasm -f elf64 ifelse.asm -o ifelse.o && ld ifelse.o -o ifelse && ./ifelse` | `b is bigger (or equal)` |
| `func.asm` | `call`, `ret`, `push`, `pop`, stack frame | `nasm -f elf64 func.asm -o func.o && ld func.o -o func && ./func` | two lines of text |
| `add_numbers.asm` + `main.c` | calling assembly from C | `nasm -f elf64 add_numbers.asm -o add_numbers.o && gcc -Wall -Wextra main.c add_numbers.o -o call_from_c && ./call_from_c` | `add_numbers(40, 2) = 42` and `add_numbers(-7, 10) = 3` |
| `square.c` | what C turns into | `gcc -O0 -S -masm=intel square.c` then `gcc square.c -o square && objdump -d -M intel square` | `total = 14` when run |

`make asm-listing` writes `square.s` (no optimisation) and `square-O2.s` (optimised) so you can compare them.

## Stepping through with gdb

The Makefile assembles with `-g -F dwarf` so gdb can show your source lines.

```bash
make add
gdb ./add
(gdb) break _start
(gdb) run
(gdb) stepi                    # run one instruction
(gdb) info registers rax rbx   # look at two registers
(gdb) stepi
(gdb) info registers rax rbx
(gdb) continue
```

For `hello`, try `x/14c &msg` to see the 14 bytes of the message in memory.

Tip: `gdb -tui ./add` or typing `layout asm` and `layout regs` inside gdb gives a split screen with code and registers.

All examples were built and run on Ubuntu 24.04 with NASM 2.16.01, GCC 13.3 and GDB 15.1.
