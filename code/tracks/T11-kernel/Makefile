# Builds the user-space demos. The kernel module and the tiny OS have their own Makefiles.
CC = gcc
CFLAGS = -Wall -Wextra -O2
PROGS = syscalls forkexec race sem vm inodes

all: $(PROGS)

syscalls: 01_syscalls.c ; $(CC) $(CFLAGS) $< -o $@
forkexec: 02_fork_exec_wait.c ; $(CC) $(CFLAGS) $< -o $@
race: 03_race.c ; $(CC) $(CFLAGS) -pthread $< -o $@
sem: 04_semaphore.c ; $(CC) $(CFLAGS) -pthread $< -o $@
vm: 05_virtual_memory.c ; $(CC) $(CFLAGS) $< -o $@
inodes: 06_inodes.c ; $(CC) $(CFLAGS) $< -o $@

clean:
	rm -f $(PROGS) notes.txt alias.txt
