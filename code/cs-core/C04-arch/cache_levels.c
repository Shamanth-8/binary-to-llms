/* cache_levels.c
 * Shows the memory hierarchy: average time per access as the working set grows.
 * We chase pointers through a randomly shuffled cycle, so the CPU cannot guess
 * the next address (no prefetching help). When the data stops fitting in L1,
 * then L2, then L3, the time per access jumps.
 * Build: gcc -O2 -Wall -Wextra cache_levels.c -o cache_levels
 * Run:   ./cache_levels
 */
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

static double now_seconds(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return t.tv_sec + t.tv_nsec / 1e9;
}

int main(void) {
    const size_t max_bytes = (size_t)256 << 20;      /* 256 MB */
    const size_t steps = 20 * 1000 * 1000;           /* accesses per size */
    size_t *next = malloc(max_bytes);
    size_t *order = malloc(max_bytes);
    if (!next || !order) { perror("malloc"); return 1; }
    srand(42);
    printf("%12s  %12s\n", "working set", "ns / access");
    for (size_t bytes = 16 << 10; bytes <= max_bytes; bytes *= 2) {
        size_t n = bytes / sizeof(size_t);
        /* build a random cycle 0 -> order[1] -> order[2] -> ... -> 0 */
        for (size_t i = 0; i < n; i++) order[i] = i;
        for (size_t i = n - 1; i > 0; i--) {         /* Fisher-Yates shuffle */
            size_t j = ((size_t)rand() * (size_t)RAND_MAX + (size_t)rand()) % (i + 1);
            size_t tmp = order[i]; order[i] = order[j]; order[j] = tmp;
        }
        for (size_t i = 0; i < n; i++) next[order[i]] = order[(i + 1) % n];

        size_t p = 0;
        double t0 = now_seconds();
        for (size_t s = 0; s < steps; s++) p = next[p];  /* each load depends on the last */
        double t = now_seconds() - t0;
        if (bytes >= (1 << 20)) printf("%9zu MB  %12.2f\n", bytes >> 20, t / steps * 1e9);
        else                    printf("%9zu KB  %12.2f\n", bytes >> 10, t / steps * 1e9);
        if (p == (size_t)-1) puts("");               /* keep p alive so the loop is not removed */
    }
    free(next); free(order);
    return 0;
}
