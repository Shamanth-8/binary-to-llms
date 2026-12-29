/* cache_traversal.c
 * Same work, same answer, very different speed.
 * Sums an N x N matrix of doubles twice:
 *   row-major    : a[i][j] with j in the inner loop (walks memory in order)
 *   column-major : a[i][j] with i in the inner loop (jumps N*8 bytes each step)
 * Build: gcc -O2 -Wall -Wextra cache_traversal.c -o cache_traversal
 * Run:   ./cache_traversal          (default N = 4096, about 128 MB)
 *        ./cache_traversal 2048
 */
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

static double now_seconds(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return t.tv_sec + t.tv_nsec / 1e9;
}

int main(int argc, char **argv) {
    size_t n = (argc > 1) ? strtoul(argv[1], NULL, 10) : 4096;
    /* one big block, indexed by hand: element (i, j) lives at a[i*n + j] */
    double *a = malloc(n * n * sizeof *a);
    if (!a) { perror("malloc"); return 1; }
    for (size_t i = 0; i < n * n; i++) a[i] = (double)(i % 7);

    double t0 = now_seconds();
    double sum_row = 0.0;
    for (size_t i = 0; i < n; i++)
        for (size_t j = 0; j < n; j++)
            sum_row += a[i * n + j];          /* next element is 8 bytes away */
    double t_row = now_seconds() - t0;

    t0 = now_seconds();
    double sum_col = 0.0;
    for (size_t j = 0; j < n; j++)
        for (size_t i = 0; i < n; i++)
            sum_col += a[i * n + j];          /* next element is n*8 bytes away */
    double t_col = now_seconds() - t0;

    printf("N = %zu (%.0f MB)\n", n, n * n * sizeof *a / 1e6);
    printf("row-major    sum = %.0f  time = %.3f s\n", sum_row, t_row);
    printf("column-major sum = %.0f  time = %.3f s\n", sum_col, t_col);
    printf("column-major is %.1fx slower\n", t_col / t_row);
    free(a);
    return 0;
}
