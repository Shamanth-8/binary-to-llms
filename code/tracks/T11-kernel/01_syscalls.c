/* 01_syscalls.c: the same "hello" three ways, from friendly to raw.
   Build: gcc -Wall -O2 01_syscalls.c -o syscalls
   Watch the system calls: strace ./syscalls                         */
#define _GNU_SOURCE
#include <stdio.h>
#include <unistd.h>
#include <sys/syscall.h>

int main(void) {
    printf("1. printf (C library, buffered)\n");
    fflush(stdout);                     /* push it out now so the order is clear */

    if (write(1, "2. write() wrapper in libc\n", 27) < 0)   /* fd 1 = stdout */
        return 1;

    syscall(SYS_write, 1, "3. raw syscall number\n", 22);

    printf("My process id is %ld (asked the kernel via getpid)\n",
           (long)syscall(SYS_getpid));
    return 0;
}
