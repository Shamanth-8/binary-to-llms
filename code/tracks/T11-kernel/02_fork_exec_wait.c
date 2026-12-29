/* 02_fork_exec_wait.c: how a shell starts a program.
   Build: gcc -Wall -O2 02_fork_exec_wait.c -o forkexec && ./forkexec */
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    printf("parent: pid %d, about to fork\n", getpid());
    fflush(stdout);

    pid_t pid = fork();                 /* one process goes in, two come out */
    if (pid < 0) { perror("fork"); return 1; }

    if (pid == 0) {                     /* child: fork returned 0 */
        printf("child:  pid %d, parent %d, now exec'ing ls\n", getpid(), getppid());
        fflush(stdout);
        char *argv[] = {"ls", "-l", "/etc/hostname", NULL};
        execvp("ls", argv);             /* replaces this program; only returns on error */
        perror("execvp");
        _exit(127);
    }

    int status;                         /* parent: fork returned the child's pid */
    waitpid(pid, &status, 0);           /* sleep until the child finishes */
    if (WIFEXITED(status))
        printf("parent: child %d exited with code %d\n", pid, WEXITSTATUS(status));
    return 0;
}
