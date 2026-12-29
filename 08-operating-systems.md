# Lesson M8: Operating systems, the manager in the middle

**Era:** 1960s to 2000s · **Time to read:** about 20 minutes

## What you'll learn

- What an operating system (OS) does and why every computer needs one
- Processes, threads, files and permissions in plain words
- The Unix family tree (Linux, macOS, Android) and Windows
- Why developers love the terminal and why servers run Linux

---

## 1. Why an OS exists

Imagine every app on your laptop fighting directly over the CPU, memory, screen and disk. Chaos. The **operating system** is the manager that sits between programs and hardware:

```
Apps (Chrome, VS Code, Spotify)
        ↓  ask for things via "system calls"
Operating system (kernel)
        ↓  controls
Hardware (CPU, RAM, disk, network, screen)
```

Its main jobs:

1. **Share the CPU**: run many programs "at once" by switching between them very quickly (multitasking).
2. **Share memory**: give each program its own space and stop programs reading each other's memory.
3. **Manage files**: turn raw disk blocks into folders and files.
4. **Talk to devices**: through **drivers**, small programs that know how to control a particular printer, GPU or Wi-Fi card.
5. **Keep things secure**: users, passwords, permissions.

The core part that does this is the **kernel**. Everything else (the desktop, file manager, settings app) is built on top.

## 2. Key ideas

- **Process**: a running program with its own memory. Opening Chrome starts processes.
- **Thread**: a line of work inside a process. One process can have many threads sharing its memory (a browser tab might use one thread for drawing, another for network).
- **Scheduler**: the part of the kernel deciding which thread runs on which CPU core next, many times a second.
- **Virtual memory**: each process believes it has a big private memory space; the OS maps that onto real RAM and spills to disk if needed.
- **File system**: how files are organised on disk (NTFS on Windows, ext4 on Linux, APFS on Mac).
- **Permissions**: who may read, write or run a file.
- **System call**: the doorway an app uses to ask the kernel for something, like "open this file" or "send this network packet".

### Concurrency vs parallelism

- **Concurrency**: juggling many tasks by switching between them (one cook handling three dishes).
- **Parallelism**: actually doing tasks at the same moment on different cores (three cooks).

These words come back when comparing languages: Go was built for easy concurrency; Python has historically had a lock (the **GIL**) that stopped threads running Python code in parallel. Python 3.13 (2024) introduced an optional build without the GIL, which is still being adopted.

## 3. A short history

| Year | Milestone |
|---|---|
| 1950s | Early machines ran one job at a time; operators loaded programs by hand |
| 1960s | **Time-sharing** systems let many users share one big computer. MULTICS project (MIT, Bell Labs, GE) |
| 1969 | Ken Thompson and Dennis Ritchie start **Unix** at Bell Labs |
| 1973 | Unix rewritten in C, making it portable to new machines |
| 1981 | **MS-DOS** ships with the IBM PC |
| 1984 | Apple **Macintosh** popularises the graphical interface (windows, icons, mouse), building on ideas from Xerox PARC |
| 1985 | Microsoft **Windows 1.0** |
| 1991 | Linus Torvalds releases the **Linux** kernel; combined with GNU tools (from Richard Stallman's GNU project, started 1983) it becomes a free Unix-like OS |
| 1993 | Windows NT, the base of every modern Windows |
| 2001 | Mac OS X, built on a Unix-based core |
| 2007–08 | iPhone (iOS) and Android (built on the Linux kernel) bring full OSes to phones |

## 4. The family tree today

```
Unix (1969)
 ├─ BSD → macOS, iOS (Apple's Darwin core)
 └─ Unix ideas → Linux (1991) → Android, Ubuntu, Fedora, servers, supercomputers
Windows NT (1993) → Windows 10 / 11 / Server
```

- **Linux** runs most web servers and cloud machines, and essentially all of the world's top supercomputers. It's free, open source and easy to automate.
- **Windows** dominates office desktops and PC gaming.
- **macOS** is popular with developers and designers because it's Unix underneath with a polished desktop.
- **Android** (Linux-based) and **iOS** run phones.

## 5. The terminal (shell)

Before graphical interfaces, you typed commands. Developers still do, because typing is precise, repeatable and scriptable.

```bash
ls                 # list files
cd projects        # change directory
mkdir demo         # make a folder
python app.py      # run a program
grep "error" log.txt   # search text in a file
```

The program reading your commands is the **shell** (bash, zsh on Linux/Mac; PowerShell on Windows). Unix's philosophy: small tools that each do one thing well, connected by **pipes**:

```bash
cat log.txt | grep "error" | wc -l    # count lines containing "error"
```

Learning the terminal pays off everywhere: servers, Docker, Git, cloud, and AI coding agents, which mostly work by running terminal commands.

## 6. Why this matters for you

- When you deploy a Python or ML app, it almost always runs on **Linux**, often inside a **container** (Lesson 13).
- Understanding processes, memory and threads explains why a model "runs out of memory" or why a server can handle many users at once.
- **Virtualisation** (running a whole OS inside another) and **containers** (lightweight isolated apps sharing one kernel) are OS ideas that made cloud computing possible.

---

## Key terms

- **Operating system / kernel**: the manager between apps and hardware, and its core
- **Driver**: code that controls a specific device
- **Process / thread**: a running program / a line of work inside it
- **Scheduler**: decides what runs on which core
- **Virtual memory**: each process gets its own illusion of memory
- **Shell / terminal**: text interface for commands
- **Concurrency vs parallelism**: juggling vs truly simultaneous

## Check yourself

1. Name three jobs of an operating system.
2. What's the difference between a process and a thread?
3. Why do most servers run Linux?
4. What does `cat log.txt | grep error` do?

**Previous:** [Lesson 7](07-high-level-languages-compilers-interpreters.md) · **Next:** [Lesson 9: Personal computers and object-oriented programming](09-personal-computers-and-oop.md)
