/* 08_malloc.c - asking for memory at run time with malloc and free */
#include <stdio.h>
#include <stdlib.h>     /* malloc, realloc, free */

int main(void) {
    int n = 5;
    /* Ask the heap for room for n ints. malloc returns NULL if it fails. */
    int *squares = malloc(n * sizeof(int));
    if (squares == NULL) {
        printf("out of memory\n");
        return 1;
    }

    for (int i = 0; i < n; i++) {
        squares[i] = (i + 1) * (i + 1);
    }

    /* Need more room? realloc grows the block (it may move it). */
    int *bigger = realloc(squares, 2 * n * sizeof(int));
    if (bigger == NULL) {
        free(squares);
        return 1;
    }
    squares = bigger;
    for (int i = n; i < 2 * n; i++) {
        squares[i] = (i + 1) * (i + 1);
    }

    for (int i = 0; i < 2 * n; i++) {
        printf("%d ", squares[i]);
    }
    printf("\n");

    free(squares);      /* give it back. Every malloc needs exactly one free. */
    squares = NULL;     /* good habit: no dangling pointer left behind */
    return 0;
}
