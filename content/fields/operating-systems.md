---
name: "Operating systems and kernels"
floor: systems
languages: [c, rust, assembly]
books: [T11, M8]
order: 20
---

The program that lets every other program share one computer.

## What it is

The operating system decides which program runs next, hands out memory, reads the disk and keeps programs from harming each other. Its core is the kernel. Writing one means working without any safety net below you.

> **Real-life example:** A building manager who hands out rooms, keys and time slots so tenants never clash.

## The main ideas

- **Process:** a running program
- **Scheduler:** chooses who runs next
- **Virtual memory:** each program sees its own private memory
- **System call:** asking the kernel for help
- **Driver:** teaches the kernel about a device

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Use Linux every day
2. Write a small shell in C
3. Read xv6
4. Write a kernel module
5. Boot your own tiny kernel

**Build this first:** A shell that can run commands and join them with a pipe.

### Level 2: Confident

- Use processes, files and pipes from C
- Explain virtual memory with a drawing
- Trace system calls

### Level 3: Advanced

- Locks, deadlocks and scheduling
- File systems that survive a crash
- Write a device driver

### Level 4: Master's level

- Virtual machines and hypervisors
- Scaling a kernel to many cores
- Verified and safe-language kernels

**A master's-size project:** Change the scheduler in a teaching kernel and measure fairness and speed against the original.

## Tools you will meet

- QEMU
- GDB
- Linux source code
- xv6

## Where it can lead

- Kernel engineer
- Systems programmer
- Driver developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The UNIX time-sharing system](https://doi.org/10.1145/361011.361061) (Ritchie and others, 1974). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Xen and the art of virtualization](https://doi.org/10.1145/945445.945462) (Barham and others, 2003). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [seL4: formal verification of an OS kernel](https://doi.org/10.1145/1629575.1629596) (Klein and others, 2009). Paper. Read it with a question in mind: what has changed since it was published?
4. *Operating Systems: Three Easy Pieces* (Arpaci-Dusseau and Arpaci-Dusseau, first published 2018). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
