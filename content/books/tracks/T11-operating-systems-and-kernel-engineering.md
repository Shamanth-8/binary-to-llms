# Track T11: Operating systems and kernel engineering

**For:** anyone who wants to know what really happens below `print()`, and anyone aiming for kernel, systems, embedded Linux or performance roles · **Before this:** [Lesson 3: Machine code and assembly](../main-path/03-machine-code-and-assembly.md), [Lesson 4: Hands-on assembly](../main-path/04-hands-on-assembly.md), [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md), [Lesson 8: Operating systems](../main-path/08-operating-systems.md) · **Time:** about 60 minutes to read, 10 to 14 weeks for the roadmap

## What you'll be able to build

- C programs that make system calls directly, start processes with `fork` and `exec`, and show virtual memory and inodes in action
- A race condition you can see with your own eyes, and two correct fixes
- A "hello world" Linux kernel module with its Makefile
- A 512-byte boot sector that switches an x86 PC into 32-bit protected mode and writes straight to the screen

All code is in [code/tracks/T11-kernel/](../../../code/tracks/T11-kernel/README.md). Lesson 8 gave you the big picture; this track opens the box.

---

## 1. How this field got here

| Year | Milestone | Why it matters |
|---|---|---|
| 1950s | **Batch systems** | Jobs on punched cards ran one after another under a small "monitor" program. No interaction |
| 1961 to 1964 | **Time-sharing** (CTSS at MIT) | The CPU switches between users so fast that each feels they own the machine. The birth of the scheduler |
| 1964 to 1969 | **Multics** (MIT, Bell Labs, GE) | Ambitious: folders, protection rings, dynamic linking. Bell Labs left in 1969 |
| 1969 | **Unix** at Bell Labs | Ken Thompson and Dennis Ritchie wanted a small, simple Multics. Rewritten in C in 1973 ([Lesson 5](../main-path/05-c-from-scratch.md)), so it could move to new machines |
| 1977 onward | **BSD** (Berkeley) | Berkeley's Unix added virtual memory and, in 1983, the TCP/IP sockets API that the whole internet still uses. FreeBSD, OpenBSD and NetBSD descend from it |
| 1987 | **Minix** | Andrew Tanenbaum's small teaching Unix, built as a microkernel, with its full source in his textbook |
| 1991 | **Linux** | Linus Torvalds, a Helsinki student, posted a hobby kernel inspired by Minix. Under the GPL it grew through volunteers, then companies |
| 1993 | **Windows NT** | Led by Dave Cutler, who earlier built DEC's VMS. A hybrid kernel, and the base of every Windows since XP |
| 2001 | **Mac OS X** with the **XNU** kernel | XNU mixes the Mach microkernel with large parts of BSD. Today it runs macOS and iOS |
| 2008 | **Android** | A Linux kernel under a Java (later Kotlin) world. It made Linux the most used kernel on Earth |
| 2022 | **Rust in Linux 6.1** | The first new language accepted into the kernel besides C and assembly |

The common thread: hardware got cheaper and more parallel, and the OS had to share it fairly and safely among ever more programs.

## 2. How AI is changing it

- **AI workloads drive kernel work.** GPU and accelerator drivers, huge memory allocations, fast networking between machines and scheduling of training jobs all need kernel support. Linux 6.12 added **sched_ext**, which lets people write CPU schedulers as eBPF programs (section 13) and experiment safely.
- **AI assistants help you read** a source tree of tens of millions of lines, as long as you check each answer against the code.
- **The bar for patches does not drop.** Every patch carries a `Signed-off-by:` line where you certify you have the right to submit it, and maintainers expect you to understand every line. A plausible-looking but wrong patch wastes a maintainer's time and damages your name on a public mailing list.
- **Using AI tools well:** give the exact kernel version (`uname -r`), since internal APIs change between releases; paste the full `dmesg` crash trace, not a summary; and only ever load AI-written kernel code in a VM after reading every line.
- **Kernel bugs are security bugs.** Automated fuzzers find kernel bugs by the thousand; humans still have to understand and fix them.

## 3. Kernel space and user space

The CPU has privilege levels. On x86 they are called **rings**: the kernel runs in **ring 0** and can do anything (touch any memory, talk to devices, turn interrupts off). Your programs run in **ring 3**, where those instructions cause a fault. ARM chips have similar levels called exception levels.

```
+---------------------------------------------+
| user space (ring 3): python, chrome, bash   |  each in its own address space
+------------------ system call --------------+
| kernel space (ring 0): scheduler, memory,   |  one shared kernel
| file systems, network stack, drivers        |
+---------------------------------------------+
| hardware: CPU, RAM, disk, network card      |
+---------------------------------------------+
```

Why bother? A bug in your program should kill only your program, and one user should not read another's files. The wall between the two spaces makes that true.

## 4. System calls: the only door

A **system call** is a request from user space to the kernel: "open this file", "give me memory", "start a process". On x86-64 Linux, the program puts a number in register `rax` (1 means `write`, 39 means `getpid`), arguments in other registers, and runs the `syscall` instruction. The CPU jumps to ring 0, the kernel does the work, puts the result in `rax` and returns. You did exactly this in assembly in [Lesson 4](../main-path/04-hands-on-assembly.md).

```c
printf("1. printf (C library, buffered)\n");
fflush(stdout);
write(1, "2. write() wrapper in libc\n", 27);       /* fd 1 = stdout */
syscall(SYS_write, 1, "3. raw syscall number\n", 22);
```

**strace** shows every system call a program makes. Run `strace ./syscalls` on `01_syscalls.c`:

```
write(1, "1. printf (C library, buffered)\n", 32) = 32
write(1, "2. write() wrapper in libc\n", 27) = 27
write(1, "3. raw syscall number\n", 22) = 22
getpid()                                = 7483
```

Three different C functions, one system call underneath. Try `strace -c ls` to get a table of how many calls of each kind `ls` makes. When a program hangs or fails mysteriously, strace is often the fastest way to see what it was really doing.

## 5. Processes and threads

A **process** is a running program: its own virtual memory, open files, and at least one thread. A **thread** is one line of execution with its own registers and stack; threads of the same process share memory. The kernel keeps a record for each one (in Linux, `struct task_struct`).

Unix starts programs in two steps, which is unusual but elegant:

- **fork()** copies the current process. It returns twice: 0 in the child, the child's id in the parent.
- **exec()** replaces the current program with a new one, keeping the same process id.
- **wait()** lets the parent sleep until the child finishes and collect its exit code.

```c
pid_t pid = fork();
if (pid == 0) {                         /* child */
    char *argv[] = {"ls", "-l", "/etc/hostname", NULL};
    execvp("ls", argv);                 /* only returns on error */
    _exit(127);
}
int status;
waitpid(pid, &status, 0);               /* parent */
printf("child exited with code %d\n", WEXITSTATUS(status));
```

Your shell does exactly this for every command. Between fork and exec the child can rearrange its open files: that is how `ls > out.txt` works.

## 6. Scheduling

With 4 CPU cores and 300 runnable threads, someone must decide who runs next. That is the **scheduler**. Every few milliseconds a timer interrupt fires, and the kernel may perform a **context switch**: save the running thread's registers, pick another, load its registers.

| Policy | Idea | Weakness |
|---|---|---|
| First come, first served | Run each job to completion | One long job blocks everyone |
| Round robin | Short time slices in turn | Ignores priority |
| Priority | Important work first | Low priority can starve |
| Fair share | Run whoever has had the least CPU | More bookkeeping |

Linux used the **Completely Fair Scheduler** (a fair-share design using a red-black tree sorted by CPU time used) from 2007, and moved to a newer algorithm called **EEVDF** in version 6.6. Real-time tasks (audio, robot control) get special policies that always run before normal ones. You can nudge priority with `nice` and watch it all in `top` or `htop`.

## 7. Virtual memory and paging

Every process believes it has a huge private memory starting near address 0. That is an illusion built by the **MMU** (memory management unit) in the CPU together with the kernel.

- Memory is cut into **pages**, usually 4 KB.
- A **page table** per process maps each virtual page to a physical page frame in RAM, with permission bits (read, write, execute, user or kernel).
- The **TLB** is a small cache of recent translations, because walking the page table on every access would be too slow.
- Touching a page that is not mapped causes a **page fault**. The kernel then either loads the page (from the program file, or from **swap** on disk), or kills the process with "segmentation fault".

`05_virtual_memory.c` proves the illusion:

```
page size: 4096 bytes
child : &global=0x55a6e9917010  global=100
parent: &global=0x55a6e9917010  global=1
```

Same address, different values: each process's address maps to a different physical page. After `fork`, parent and child share pages marked read-only; the first write triggers a fault and the kernel copies just that page. This is **copy-on-write**, and it is why fork is cheap. The addresses change every run because of **ASLR** (address space layout randomisation), which stops attackers guessing where things live.

## 8. Interrupts

The CPU cannot keep asking every device "anything new?". Instead, devices raise an **interrupt**: the CPU stops what it is doing, saves its state and jumps to a handler registered in a table (on x86 the **IDT**, interrupt descriptor table).

| Kind | Example |
|---|---|
| Hardware interrupt (IRQ) | A key press, a network packet arriving, a disk finishing a read, the timer tick |
| Exception (fault) | Divide by zero, page fault, invalid instruction |
| Deliberate trap | The `syscall` instruction, breakpoints |

Handlers must be fast because other work is paused, so Linux splits them: a short **top half** acknowledges the device and a **bottom half** does the heavier work later. See live counts with `cat /proc/interrupts`.

## 9. File systems and inodes

A disk is just numbered blocks. A **file system** (ext4, XFS, Btrfs on Linux; NTFS on Windows; APFS on macOS) organises them into files and folders.

On Unix file systems each file has an **inode**: a record holding its size, owner, permissions, timestamps and the list of blocks holding its data. The inode does **not** hold the name. A **directory** is just a table mapping names to inode numbers. That means one file can have two names (**hard links**), and deleting a name only removes the file when the link count reaches zero.

```
notes.txt    inode 763100     links 2  size 12 bytes
alias.txt    inode 763100     links 2  size 12 bytes
after deleting notes.txt:
alias.txt    inode 763100     links 1  size 12 bytes
```

Try `ls -i` and `stat` on any file. Above all the real file systems sits the **VFS** (virtual file system) layer, a common interface so that `open` and `read` work the same on ext4, a USB stick or `/proc`, which is not on disk at all but generated by the kernel when you read it.

## 10. Device drivers

A **driver** is kernel code for one kind of hardware. It reads and writes the device's registers (usually mapped to memory addresses), handles its interrupts, and sets up **DMA** so the device copies data to RAM without the CPU. Upward it offers a standard interface:

- **Character devices** (byte streams): serial ports, `/dev/null`, `/dev/random`
- **Block devices** (fixed-size blocks): disks, SSDs
- **Network devices**: Ethernet and Wi-Fi cards, used through sockets

"Everything is a file" means many devices appear under `/dev`. In the Linux source, `drivers/` is by far the largest folder: most kernel code exists to support hardware.

## 11. Synchronization

When threads share data, the result can depend on timing. That is a **race condition**. `counter++` looks like one step but is three: load, add, store. Two threads can both load 5, both add 1 and both store 6, losing an update.

```c
static void *worker(void *arg) {
    for (int i = 0; i < ADDS; i++) {
        if (strcmp(mode, "mutex") == 0) {
            pthread_mutex_lock(&lock);    /* one thread at a time */
            counter++;
            pthread_mutex_unlock(&lock);
        } else if (strcmp(mode, "atomic") == 0) {
            atomic_fetch_add(&acounter, 1);
        } else {
            counter++;                    /* broken */
        }
    }
    return NULL;
}
```

Four threads, one million adds each:

```
mode=none   expected 4000000, got 2191430, lost 1808570 updates
mode=mutex  expected 4000000, got 4000000, lost 0 updates
mode=atomic expected 4000000, got 4000000, lost 0 updates
```

The tools:

| Tool | What it does |
|---|---|
| **Mutex** | A lock. Only the holder may enter the **critical section**; others sleep |
| **Spinlock** | Waiters loop instead of sleeping. For very short kernel sections and interrupt handlers, which must not sleep |
| **Semaphore** | A counter. `wait` decrements (sleeping at 0), `post` increments. Counts resources such as free buffer slots (`04_semaphore.c`) |
| **Atomic operation** | A single indivisible CPU instruction, like `lock add` on x86 |
| **RCU** | Read-copy-update: readers take no lock, writers publish new copies |

Locks bring **deadlock**: thread A holds lock 1 and waits for lock 2, thread B the reverse. The usual cure is to always take locks in the same order. Compile with `-fsanitize=thread` and ThreadSanitizer reports races for you.

## 12. Monolithic kernels, microkernels and the Linux source

| Design | Idea | Examples |
|---|---|---|
| **Monolithic** | All services (file systems, drivers, network) run in kernel space as one program. Fast, but a driver bug can crash everything | Linux, the BSDs |
| **Microkernel** | The kernel does only the minimum (address spaces, threads, message passing). Drivers and file systems are user-space servers. Safer, but messages cost time | Minix 3, QNX (common in cars), seL4 (mathematically proven correct) |
| **Hybrid** | A microkernel-style design with many services moved back into kernel space for speed | Windows NT, XNU |

Tanenbaum and Torvalds argued about this in public in 1992. Linux softened the monolithic weakness with **loadable modules**, loaded and unloaded while running.

**The Linux source tree**, top-level folders worth knowing:

| Folder | Contents |
|---|---|
| `arch/` | Code for each CPU family (x86, arm64, riscv): boot, interrupts, page tables |
| `kernel/` | Scheduler, signals, timers, process creation |
| `mm/` | Memory management: page allocator, virtual memory, swap |
| `fs/` | VFS and every file system (`fs/ext4/`, `fs/btrfs/`) |
| `drivers/` | Device drivers, the biggest part |
| `net/` | The network stack: TCP/IP, sockets |
| `rust/` | Rust support and safe wrappers |
| `Documentation/` | Real docs, including how to submit patches |

**How kernel development works.** There is no pull-request button. Work happens by email:

1. Commit your change in git; check its style with `scripts/checkpatch.pl`.
2. `scripts/get_maintainer.pl` (using the `MAINTAINERS` file) tells you which **maintainers** and mailing lists own that code.
3. Mail the patch as plain text with `git send-email`, with a `Signed-off-by:` line.
4. Reviewers reply inline; you send "v2", "v3" until it is accepted.
5. Maintainers collect patches in their trees. Linus Torvalds pulls them in a two-week **merge window**, then releases weekly "rc" test versions; a new kernel ships roughly every nine or ten weeks.

**Rust in the kernel** arrived in 6.1. Its ownership rules (see the C vs Rust comparison in [Lesson 12](../main-path/12-choosing-a-language.md)) rule out whole classes of memory bugs at compile time. Today it is used mainly for new drivers, with C still the core language.

## 13. eBPF: safe programs inside the kernel

**eBPF** (extended Berkeley Packet Filter, around 2014 onward) lets you load small programs into a running kernel without writing a module. The kernel's **verifier** checks each program first: it must terminate, must not read memory it shouldn't, and cannot crash the kernel. Then a JIT compiler turns it into machine code. Programs attach to **hooks**: system calls, kernel functions, network packets, tracepoints.

Uses: tracing, performance analysis, fast networking, security monitoring. A one-liner with the `bpftrace` tool (needs root on a real Linux machine) shows every file being opened, system-wide:

```bash
sudo bpftrace -e 'tracepoint:syscalls:sys_enter_openat { printf("%s %s\n", comm, str(args->filename)); }'
```

`comm` is the process name. Compare this with strace, which watches one process and slows it down a lot.

## 14. Roadmap

| Weeks | Focus | Done when you can |
|---|---|---|
| 1 to 2 | C pointers, structs, bit operations | Read pointer-heavy linked list code with ease |
| 3 to 4 | System calls, processes, signals; strace, gdb | Write a mini shell with fork, exec and wait |
| 5 to 6 | Threads, locks, memory; sanitizers, Valgrind | Write a thread-safe queue and prove it |
| 7 to 8 | xv6 (MIT's tiny teaching Unix) or section 16 | Add a new system call to xv6 |
| 9 to 10 | Modules, character drivers, sysfs, in a VM | Write a device that user programs can read |
| 11 to 14 | One subsystem; your own kernel build; eBPF | Boot a kernel you built; send one small real patch |

## 15. Build along: a hello world kernel module

`hello-module/hello.c`:

```c
#include <linux/init.h>
#include <linux/module.h>
#include <linux/kernel.h>

static int times = 1;
module_param(times, int, 0444);   /* insmod hello.ko times=3 */

static int __init hello_init(void)
{
	int i;

	for (i = 0; i < times; i++)
		pr_info("hello: hello from the kernel (%d)\n", i + 1);
	return 0;
}

/* hello_exit() prints a goodbye line the same way */
module_init(hello_init);
module_exit(hello_exit);
MODULE_LICENSE("GPL");
```

Kernel code has no `printf` and no C library: `pr_info` writes to the kernel's log buffer. `module_init` names the function run on load; a non-zero return would make loading fail. Without `MODULE_LICENSE("GPL")` the kernel marks itself "tainted" and refuses some features.

The `Makefile` does not compile the code itself. It hands the job to the kernel's own build system with `make -C /lib/modules/$(uname -r)/build M=$(CURDIR) modules`, which produces `hello.ko`:

```bash
make
sudo insmod hello.ko times=3   # insert the module into the running kernel
sudo dmesg | tail -5           # read the kernel log: three hello lines
lsmod | grep hello             # it is now listed as loaded
sudo rmmod hello               # remove it; dmesg shows goodbye
```

**This could not be loaded here.** The manual's container has no kernel headers and, like every container, shares its host's kernel, so loading modules is forbidden. Use a Linux virtual machine (VirtualBox or similar with Ubuntu) with Secure Boot off, so a mistake only crashes the VM. A bug in a module can freeze the whole system: there is no ring 3 safety net.

## 16. Build along: a tiny bootable OS

When an old-style PC (or the QEMU emulator) starts, the **BIOS** reads the first 512-byte sector of the disk to address `0x7C00` and jumps there, but only if the last two bytes are `0x55 0xAA`. The CPU starts in 16-bit **real mode**, like a 1978 Intel 8086: no protection, only 1 MB addressable. Modern PCs use UEFI instead, but QEMU's default firmware still supports this classic path, which is simpler to learn.

The build-along outline:

1. **Boot sector** (below): segments, stack, BIOS print, protected mode, write to the screen.
2. **Load more sectors** with BIOS `int 0x13` while still in real mode; 512 bytes fills fast.
3. **Jump to C**: build `kernel_main()` with `gcc -m32 -ffreestanding -nostdlib` and call it.
4. **Interrupts**: an IDT, the PIC interrupt controller, timer and keyboard handlers.
5. **Memory and tasks**: a page allocator, paging, 64-bit long mode, a scheduler.

Step 1 in full:

```nasm
[org 0x7c00]
[bits 16]
start:
    cli
    xor ax, ax
    mov ds, ax
    mov es, ax
    mov ss, ax
    mov sp, 0x7c00
    sti
    mov si, msg_real
    call print16            ; BIOS int 0x10 teletype, character by character
    in al, 0x92             ; enable the A20 line so memory above 1 MB works
    or al, 2
    out 0x92, al

    cli
    lgdt [gdt_descriptor]   ; load the segment table
    mov eax, cr0
    or eax, 1               ; set the protection enable bit
    mov cr0, eax
    jmp CODE_SEG:protected_mode

[bits 32]
protected_mode:
    mov ax, DATA_SEG
    mov ds, ax
    ; ... other segment registers and the stack ...
    mov esi, msg_prot
    mov edi, 0xb8000 + 160*2    ; VGA text memory, row 2
.loop:
    lodsb
    test al, al
    jz .hang
    mov ah, 0x2f                ; white on green
    mov [edi], ax
    add edi, 2
    jmp .loop
.hang:
    hlt
    jmp .hang

times 510 - ($ - $$) db 0
dw 0xaa55
```

The full file adds `print16`, the messages and the **GDT**. Key ideas:

- **The GDT** (global descriptor table) holds 8-byte segment descriptors. Ours are "flat": base 0, limit 4 GB, one for code, one for data. In protected mode a segment register holds an offset into this table (0x08, 0x10), not an address.
- **The far jump** after setting CR0 reloads `CS` from the GDT and throws away instructions the CPU had already fetched in 16-bit mode.
- **VGA text memory** at `0xB8000` is the screen: 80 columns by 25 rows, two bytes per cell (the character, then its colour). Writing there makes text appear, with no driver at all. BIOS calls no longer work in protected mode, so this is our only output.

```bash
nasm -f bin boot.asm -o boot.bin      # exactly 512 bytes
qemu-system-i386 -drive format=raw,file=boot.bin
```

**Tested here:** it assembles to exactly 512 bytes ending in `55 aa`. QEMU is not installed in this container, so it was not booted in QEMU. Instead `emulate_boot.py` ran it in the Unicorn CPU emulator (built from QEMU's CPU code), confirming the BIOS message, the switch to protected mode and "Hello from 32-bit protected mode!" in VGA memory. Run `make run` on your own machine to see it.

## 17. Jobs and next steps

**Role names to search for in Bangalore**, which has many semiconductor, networking, storage, automotive and cloud engineering centres:

- Linux Kernel Engineer, Systems Software Engineer
- Embedded Linux Engineer, Device Driver Engineer
- BSP (Board Support Package) Engineer: bringing Linux up on new boards
- Firmware / Bootloader Engineer, Virtualization Engineer
- Performance Engineer (profiling, eBPF)
- Systems Validation / Test Engineer (a common way in)

Interviews go deep on C, pointers, processes vs threads, locks, virtual memory and "what happens when you type `ls` and press Enter".

**Portfolio ideas:** a mini shell with pipes; a character device driver with a test program; the tiny OS reading the keyboard; an eBPF tool showing which processes open most files. Even one small accepted kernel patch is a strong signal.

---

## Key terms

- **Kernel / user space**, **ring 0 / ring 3**
- **System call**, **strace**
- **Process**, **thread**, **fork / exec / wait**, **context switch**, **scheduler**
- **Virtual memory**, **page**, **page table**, **MMU**, **TLB**, **page fault**, **copy-on-write**, **swap**
- **Interrupt**, **IRQ**, **IDT**, **inode**, **hard link**, **VFS**, **driver**, **DMA**
- **Race condition**, **critical section**, **mutex**, **spinlock**, **semaphore**, **atomic**, **deadlock**
- **Monolithic / micro / hybrid kernel**, **loadable module**, **eBPF**, **verifier**
- **Boot sector**, **real mode**, **protected mode**, **GDT**, **VGA text memory**

## Check yourself

1. Why does `printf` end up as a `write` system call, and what does the CPU do differently when it runs the `syscall` instruction?
2. After `fork`, the parent and child print the same address for `global` but different values. Explain how.
3. Why does `counter++` lose updates with four threads, and why do both a mutex and an atomic add fix it?
4. What are the two conditions for the BIOS to boot a sector, and why must the boot code stop using `int 0x10` after entering protected mode?

## Try this next

1. **Mini shell.** Extend `02_fork_exec_wait.c` into a loop that reads a line, splits it into words and runs it. Then add `>` redirection using `open` and `dup2` in the child before `exec`.
2. **Deadlock on purpose.** Write two threads that take two mutexes in opposite orders and hang forever. Then fix it by taking them in the same order.
3. **Grow the boot sector.** Print a second line in another colour, then add a loop that fills the whole screen with a pattern by writing all 2000 cells of VGA memory.

## Go deeper (MTech / PhD level)

- **Operating Systems: Three Easy Pieces**, Remzi and Andrea Arpaci-Dusseau (free online): the best modern undergraduate to masters text on virtualisation, concurrency and persistence.
- **MIT 6.1810 (formerly 6.S081) Operating System Engineering** with the xv6 teaching kernel: you add system calls, page tables and locks to a real, small Unix.
- **Linux Kernel Development**, Robert Love: a clear tour of how Linux implements processes, scheduling, memory and synchronisation.
- **Linux Device Drivers, 3rd edition**, Corbet, Rubini and Kroah-Hartman: the classic driver book. The kernel APIs are dated, but the concepts still hold.
- **seL4: Formal Verification of an OS Kernel**, Klein and others (SOSP 2009): how a microkernel was proven correct by machine-checked mathematics.

**Back to:** [README](../../reference/contents.md)
