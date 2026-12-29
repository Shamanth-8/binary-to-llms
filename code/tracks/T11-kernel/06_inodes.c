/* 06_inodes.c: a file name is just a pointer to an inode.
   Creates a file, hard-links it, and prints inode numbers and link counts.
   Build: gcc -Wall -O2 06_inodes.c -o inodes && ./inodes             */
#include <stdio.h>
#include <unistd.h>
#include <sys/stat.h>

static void show(const char *path) {
    struct stat st;
    if (stat(path, &st) != 0) { perror(path); return; }
    printf("%-12s inode %-10lu links %lu  size %ld bytes\n",
           path, (unsigned long)st.st_ino, (unsigned long)st.st_nlink, (long)st.st_size);
}

int main(void) {
    FILE *f = fopen("notes.txt", "w");
    if (!f) { perror("fopen"); return 1; }
    fputs("hello inode\n", f);
    fclose(f);

    unlink("alias.txt");                /* in case a previous run left it */
    if (link("notes.txt", "alias.txt") != 0) {   /* second name, same inode */
        perror("link"); return 1;
    }
    show("notes.txt");
    show("alias.txt");

    unlink("notes.txt");                /* remove one name: data survives */
    printf("after deleting notes.txt:\n");
    show("alias.txt");
    unlink("alias.txt");                /* last name gone: inode is freed */
    return 0;
}
