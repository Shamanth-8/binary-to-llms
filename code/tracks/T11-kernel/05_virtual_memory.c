/* 05_virtual_memory.c: two processes, the same address, different values.
   Shows that addresses are virtual and that fork uses copy-on-write.
   Build: gcc -Wall -O2 05_virtual_memory.c -o vm && ./vm             */
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

int global = 1;

int main(void) {
    printf("page size: %ld bytes\n", sysconf(_SC_PAGESIZE));
    int local = 5;
    int *heap = malloc(sizeof *heap);
    *heap = 9;
    printf("code  (main)   at %p\n", (void *)main);
    printf("data  (global) at %p\n", (void *)&global);
    printf("heap  (malloc) at %p\n", (void *)heap);
    printf("stack (local)  at %p\n", (void *)&local);
    fflush(stdout);

    pid_t pid = fork();
    if (pid == 0) {
        global = 100;                   /* first write copies the page for the child */
        printf("child : &global=%p  global=%d\n", (void *)&global, global);
        exit(0);
    }
    waitpid(pid, NULL, 0);
    printf("parent: &global=%p  global=%d\n", (void *)&global, global);
    free(heap);
    return 0;
}
