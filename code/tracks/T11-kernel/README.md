# Track 11 code: Operating systems and kernel engineering

Code for [Track 11: Operating systems and kernel engineering](../../../content/books/tracks/T11-operating-systems-and-kernel-engineering.md).

| File | What it shows | Needs |
|---|---|---|
| `01_syscalls.c` | `printf`, `write()` and a raw `syscall()` all become the same `write` system call | Linux, gcc, strace (optional) |
| `02_fork_exec_wait.c` | How a shell starts a program: `fork`, `execvp`, `waitpid` | Linux or macOS, gcc |
| `03_race.c` | A race condition with 4 threads, fixed with a mutex or an atomic | gcc with pthreads |
| `04_semaphore.c` | Producer and consumer with two counting semaphores and a mutex | Linux, gcc with pthreads (macOS lacks unnamed `sem_init`) |
| `05_virtual_memory.c` | Same virtual address, different values after `fork` (copy-on-write) | Linux or macOS, gcc |
| `06_inodes.c` | Hard links: two names, one inode, link counts | Linux or macOS, gcc |
| `hello-module/` | A loadable kernel module (`hello.ko`) with a Makefile | A real Linux machine or VM with kernel headers, root |
| `tinyos/boot.asm` | 512-byte boot sector: real mode, BIOS print, protected mode, VGA text memory | nasm; QEMU to run it |
| `tinyos/emulate_boot.py` | Optional checker that runs `boot.bin` in the Unicorn CPU emulator | Python venv with `pip install unicorn` |

Windows users: use WSL 2 (Ubuntu) for everything here.

## Run the user-space demos

```bash
make                      # builds syscalls forkexec race sem vm inodes
./syscalls
strace ./syscalls         # see each system call; try: strace -c ls
./forkexec
./race none ; ./race mutex ; ./race atomic
./sem
./vm
./inodes
make clean
```

To catch the race automatically: `gcc -g -O1 -fsanitize=thread -pthread 03_race.c -o race_tsan && ./race_tsan none`.

## The kernel module (do this in a VM, not on your only laptop)

```bash
cd hello-module
make                      # needs linux-headers for your exact running kernel
sudo insmod hello.ko times=3
sudo dmesg | tail -5      # the kernel log shows the hello lines
lsmod | grep hello
modinfo hello.ko
sudo rmmod hello
sudo dmesg | tail -2      # goodbye line
make clean
```

If Secure Boot is on, the kernel may refuse unsigned modules. Use a VM with Secure Boot off.

## The boot sector

```bash
cd tinyos
make            # nasm -f bin boot.asm -o boot.bin
make check      # size must be 512 bytes, last two bytes 55 aa
make run        # qemu-system-i386 -drive format=raw,file=boot.bin
```

Install QEMU with `sudo apt install qemu-system-x86` (Ubuntu) or `brew install qemu` (macOS). You should see the BIOS line "Booting in 16-bit real mode..." and, on row 2, "Hello from 32-bit protected mode!" in white on green.

## What was tested here

Tested in a Linux container (kernel 6.18, gcc, nasm, strace):

- All six C programs built with `-Wall -Wextra -O2` with no warnings and ran. `race none` lost about 1.8 million of 4 million updates in two runs; `race mutex` and `race atomic` got exactly 4,000,000. ThreadSanitizer reported the data race in `none` mode and stayed quiet in `mutex` mode. `sem` printed the sum 385. `vm` showed the child and parent at the same address with values 100 and 1. `inodes` showed both names sharing one inode with 2 links, then 1.
- `strace ./syscalls` showed three `write` calls for the three methods and one `getpid`.
- `boot.asm` assembled with nasm to exactly 512 bytes ending in `55 aa`, and disassembled cleanly with `ndisasm`. QEMU is not installed here, so it was **not booted in QEMU**. Instead `emulate_boot.py` ran it in the Unicorn emulator (which is built from QEMU's CPU code), faking the BIOS print: the BIOS text appeared, CR0 ended with the protection bit set, and VGA memory row 2 held "Hello from 32-bit protected mode!" with attribute 0x2f.
- `hello-module` was **not built or loaded**: the container has no kernel headers and no permission to load modules (containers share the host's kernel). It follows the standard out-of-tree module pattern.
