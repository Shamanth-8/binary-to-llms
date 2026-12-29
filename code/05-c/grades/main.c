/* main.c - command-line front end for the grade book.
 * Usage:
 *   ./grades add NAME MARKS     add a student (name has no spaces)
 *   ./grades remove NAME        remove a student
 *   ./grades list               show everyone with letter grades
 *   ./grades stats              average, highest, lowest
 * Data is kept in grades.txt in the current folder.
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "grades.h"

#define DATA_FILE "grades.txt"

static void usage(const char *prog) {
    printf("usage:\n");
    printf("  %s add NAME MARKS\n", prog);
    printf("  %s remove NAME\n", prog);
    printf("  %s list\n", prog);
    printf("  %s stats\n", prog);
}

int main(int argc, char **argv) {
    if (argc < 2) {
        usage(argv[0]);
        return 1;
    }

    GradeBook gb;
    gb_init(&gb);
    gb_load(&gb, DATA_FILE);

    int status = 0;
    const char *cmd = argv[1];

    if (strcmp(cmd, "add") == 0 && argc == 4) {
        char *end;
        long marks = strtol(argv[3], &end, 10);    /* safer than atoi */
        if (*end != '\0' || gb_add(&gb, argv[2], (int)marks) != 0) {
            printf("Could not add. Marks must be 0 to 100, name under %d chars.\n", NAME_LEN);
            status = 1;
        } else {
            gb_save(&gb, DATA_FILE);
            printf("Added %s with %ld marks.\n", argv[2], marks);
        }
    } else if (strcmp(cmd, "remove") == 0 && argc == 3) {
        if (gb_remove(&gb, argv[2]) == 0) {
            gb_save(&gb, DATA_FILE);
            printf("Removed %s.\n", argv[2]);
        } else {
            printf("No student called %s.\n", argv[2]);
            status = 1;
        }
    } else if (strcmp(cmd, "list") == 0) {
        gb_print(&gb);
    } else if (strcmp(cmd, "stats") == 0) {
        gb_stats(&gb);
    } else {
        usage(argv[0]);
        status = 1;
    }

    gb_free(&gb);
    return status;
}
