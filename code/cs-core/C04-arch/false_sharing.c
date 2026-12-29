/* false_sharing.c
 * Cache coherence in action. Two threads each increment their OWN counter.
 *   packed: the two counters sit next to each other, in the same 64-byte cache line
 *   padded: each counter has a cache line to itself
 * In the packed case the line ping-pongs between the two cores' caches on every
 * write (the coherence protocol must invalidate the other core's copy), so it is
 * slower even though the threads never touch each other's data.
 * Each case runs 5 times and we print every run and the median, because timing on
 * a shared or virtual machine is noisy. On a cloud VM the two "cores" you get may
 * secretly be two hyperthreads of ONE physical core, which share an L1 cache, and
 * then the packed case is not slow at all. On a laptop with real separate cores
 * you should see the slowdown on every run.
 * Build: gcc -O2 -Wall -Wextra -pthread false_sharing.c -o false_sharing
 */
#define _GNU_SOURCE
#include <pthread.h>
#include <sched.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <unistd.h>

#define ITERS 100000000L
#define RUNS 5

struct packed { volatile long a; volatile long b; };                  /* 16 bytes, one line */
struct padded { volatile long a; char pad[56]; volatile long b; };    /* a and b 64 bytes apart */

static struct packed P __attribute__((aligned(64)));
static struct padded Q __attribute__((aligned(64)));

struct job { volatile long *counter; int cpu; };

static void *inc(void *arg) {
    struct job *j = arg;
    cpu_set_t set;                      /* pin this thread to one core (Linux only) */
    CPU_ZERO(&set);
    CPU_SET(j->cpu, &set);
    pthread_setaffinity_np(pthread_self(), sizeof set, &set);
    for (long i = 0; i < ITERS; i++) (*j->counter)++;
    return NULL;
}

static double run_once(volatile long *x, volatile long *y) {
    struct timespec t0, t1;
    pthread_t ta, tb;
    long ncpu = sysconf(_SC_NPROCESSORS_ONLN);
    struct job ja = { x, 0 }, jb = { y, ncpu > 1 ? (int)(ncpu - 1) : 0 };
    *x = 0; *y = 0;
    clock_gettime(CLOCK_MONOTONIC, &t0);
    pthread_create(&ta, NULL, inc, &ja);
    pthread_create(&tb, NULL, inc, &jb);
    pthread_join(ta, NULL);
    pthread_join(tb, NULL);
    clock_gettime(CLOCK_MONOTONIC, &t1);
    return (t1.tv_sec - t0.tv_sec) + (t1.tv_nsec - t0.tv_nsec) / 1e9;
}

static int cmp(const void *a, const void *b) {
    double d = *(const double *)a - *(const double *)b;
    return (d > 0) - (d < 0);
}

static double median_run(const char *name, volatile long *x, volatile long *y) {
    double t[RUNS];
    printf("%-7s runs:", name);
    for (int i = 0; i < RUNS; i++) { t[i] = run_once(x, y); printf(" %.3f", t[i]); }
    printf(" s\n");
    qsort(t, RUNS, sizeof t[0], cmp);
    return t[RUNS / 2];
}

int main(void) {
    double t_packed = median_run("packed", &P.a, &P.b);
    double t_padded = median_run("padded", &Q.a, &Q.b);
    printf("median packed (same cache line):  %.3f s  (a=%ld b=%ld)\n", t_packed, P.a, P.b);
    printf("median padded (separate lines):   %.3f s  (a=%ld b=%ld)\n", t_padded, Q.a, Q.b);
    printf("false sharing cost (median): %.1fx\n", t_packed / t_padded);
    return 0;
}
