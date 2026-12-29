/* branch_prediction.c
 * Sums only the elements >= 128 of a random byte array, once unsorted and once sorted.
 * Sorted data makes the "if" predictable (all no, then all yes), so the branch
 * predictor is almost always right and the loop runs much faster.
 * Build so that gcc keeps a real branch. Normally gcc turns this "if" into a
 * branch-free conditional move (cmov), which removes the effect; the two
 * -fno-if-conversion flags switch that trick off so you can see the predictor:
 *   gcc -O1 -fno-if-conversion -fno-if-conversion2 -Wall -Wextra branch_prediction.c -o branch_prediction
 * Then try plain -O1 or -O2: both versions become equally fast, because there is
 * no branch left to mispredict.
 */
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define N (1 << 24)       /* 16 million values */
#define REPEAT 5

static double now_seconds(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return t.tv_sec + t.tv_nsec / 1e9;
}

static int cmp(const void *a, const void *b) {
    return *(const unsigned char *)a - *(const unsigned char *)b;
}

static double timed_sum(const unsigned char *d, long long *out) {
    double t0 = now_seconds();
    long long sum = 0;
    for (int r = 0; r < REPEAT; r++)
        for (int i = 0; i < N; i++)
            if (d[i] >= 128)          /* the branch the predictor must guess */
                sum += d[i];
    *out = sum;
    return now_seconds() - t0;
}

int main(void) {
    unsigned char *d = malloc(N);
    if (!d) { perror("malloc"); return 1; }
    srand(1);
    for (int i = 0; i < N; i++) d[i] = rand() & 0xFF;

    long long s1, s2;
    double t_unsorted = timed_sum(d, &s1);
    qsort(d, N, 1, cmp);
    double t_sorted = timed_sum(d, &s2);

    printf("unsorted: sum = %lld  time = %.3f s\n", s1, t_unsorted);
    printf("sorted:   sum = %lld  time = %.3f s\n", s2, t_sorted);
    printf("sorted is %.1fx faster\n", t_unsorted / t_sorted);
    free(d);
    return 0;
}
