/* simd_sum.c
 * SIMD: one instruction, many numbers. Adds two float arrays element by element:
 *   scalar: one float per add
 *   sse   : four floats per add, using SSE intrinsics (x86 only)
 * Build: gcc -O2 -fno-tree-vectorize -Wall -Wextra simd_sum.c -o simd_sum
 * The arrays are small on purpose. With big arrays both loops wait on RAM and
 * run at the same speed: SIMD only helps when the data is already close by.
 * (-fno-tree-vectorize stops gcc from turning the scalar loop into SIMD by itself,
 *  so we can see the difference. Remove it with -O3 and the scalar loop speeds up too.)
 */
#include <immintrin.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define N 4096             /* 4096 floats = 16 KB per array, 48 KB for all three: fits in cache */
#define REPEAT 100000      /* so we measure the adds, not the wait for RAM */

static double now_seconds(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return t.tv_sec + t.tv_nsec / 1e9;
}

static void add_scalar(const float *a, const float *b, float *c, int n) {
    for (int i = 0; i < n; i++) c[i] = a[i] + b[i];
}

static void add_sse(const float *a, const float *b, float *c, int n) {
    for (int i = 0; i < n; i += 4) {                 /* n is a multiple of 4 */
        __m128 va = _mm_load_ps(a + i);              /* load 4 floats */
        __m128 vb = _mm_load_ps(b + i);
        _mm_store_ps(c + i, _mm_add_ps(va, vb));     /* 4 adds in one instruction */
    }
}

int main(void) {
    float *a = aligned_alloc(16, N * sizeof(float));
    float *b = aligned_alloc(16, N * sizeof(float));
    float *c = aligned_alloc(16, N * sizeof(float));
    if (!a || !b || !c) { perror("alloc"); return 1; }
    for (int i = 0; i < N; i++) { a[i] = i * 0.5f; b[i] = 1.0f; }

    double t0 = now_seconds();
    for (int r = 0; r < REPEAT; r++) add_scalar(a, b, c, N);
    double t_scalar = now_seconds() - t0;
    float check1 = c[N - 1];

    t0 = now_seconds();
    for (int r = 0; r < REPEAT; r++) add_sse(a, b, c, N);
    double t_sse = now_seconds() - t0;
    float check2 = c[N - 1];

    printf("scalar: %.3f s  (c[last] = %.1f)\n", t_scalar, check1);
    printf("sse:    %.3f s  (c[last] = %.1f)\n", t_sse, check2);
    printf("sse is %.1fx faster\n", t_scalar / t_sse);
    free(a); free(b); free(c);
    return 0;
}
