/* 10_fileio.c - writing a file, then reading it back */
#include <stdio.h>

int main(void) {
    FILE *f = fopen("notes.txt", "w");     /* "w" = write (replaces the file) */
    if (f == NULL) {
        perror("fopen");                   /* prints why it failed */
        return 1;
    }
    fprintf(f, "Asha 88\n");
    fprintf(f, "Ravi 74\n");
    fprintf(f, "Meera 95\n");
    fclose(f);                             /* always close what you open */

    f = fopen("notes.txt", "r");           /* "r" = read */
    if (f == NULL) {
        perror("fopen");
        return 1;
    }
    char name[32];
    int marks, total = 0, count = 0;
    /* %31s reads at most 31 chars, so it can never overflow name[32] */
    while (fscanf(f, "%31s %d", name, &marks) == 2) {
        printf("read: %s has %d\n", name, marks);
        total += marks;
        count++;
    }
    fclose(f);
    if (count > 0) {
        printf("average = %.2f\n", (double)total / count);
    }
    return 0;
}
