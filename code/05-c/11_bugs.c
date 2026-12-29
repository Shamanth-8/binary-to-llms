/* 11_bugs.c - three classic C bugs, on purpose. Run each one under
 * AddressSanitizer to see how the tool catches it:
 *
 *   gcc -Wall -Wextra -g -fsanitize=address 11_bugs.c -o bugs
 *   ./bugs overflow     ./bugs offbyone     ./bugs uaf
 *
 * Without -fsanitize=address these may print junk, crash, or worse,
 * seem to work fine. That last case is the dangerous one.
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void buffer_overflow(const char *input) {
    char *buf = malloc(8);                 /* room for 7 chars + '\0' */
    if (!buf) return;
    strcpy(buf, input);                    /* BUG: no length check */
    printf("buf = %s\n", buf);
    free(buf);
}

static void off_by_one(void) {
    int *marks = malloc(5 * sizeof(int));
    if (!marks) return;
    for (int i = 0; i <= 5; i++) {         /* BUG: <= should be < */
        marks[i] = 100;                    /* marks[5] is past the end */
    }
    printf("filled the marks\n");
    free(marks);
}

/* Freeing through a helper hides the bug from the compiler's own
 * -Wuse-after-free check, just like it would be hidden in a big real program. */
static void release(int *p) {
    free(p);
}

static void use_after_free(void) {
    int *score = malloc(sizeof(int));
    if (!score) return;
    *score = 42;
    release(score);
    printf("score = %d\n", *score);        /* BUG: memory already given back */
}

int main(int argc, char **argv) {
    if (argc < 2) {
        printf("usage: %s overflow | offbyone | uaf\n", argv[0]);
        return 1;
    }
    if (strcmp(argv[1], "overflow") == 0) buffer_overflow("this is far too long");
    else if (strcmp(argv[1], "offbyone") == 0) off_by_one();
    else if (strcmp(argv[1], "uaf") == 0) use_after_free();
    else printf("unknown bug name\n");
    return 0;
}
