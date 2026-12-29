/* 03_race.c: a race condition and two fixes.
   Build: gcc -Wall -O2 -pthread 03_race.c -o race
   Run:   ./race none     (broken: total is usually wrong)
          ./race mutex    (fixed with a lock)
          ./race atomic   (fixed with an atomic add)                 */
#include <stdio.h>
#include <string.h>
#include <pthread.h>
#include <stdatomic.h>

#define THREADS 4
#define ADDS    1000000

static volatile long counter = 0;       /* volatile so -O2 keeps every load and store */
static atomic_long acounter = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static const char *mode = "none";

static void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < ADDS; i++) {
        if (strcmp(mode, "mutex") == 0) {
            pthread_mutex_lock(&lock);  /* only one thread at a time past here */
            counter++;
            pthread_mutex_unlock(&lock);
        } else if (strcmp(mode, "atomic") == 0) {
            atomic_fetch_add(&acounter, 1);   /* one indivisible CPU instruction */
        } else {
            counter++;                  /* load, add, store: three steps, can interleave */
        }
    }
    return NULL;
}

int main(int argc, char **argv) {
    if (argc > 1) mode = argv[1];
    pthread_t t[THREADS];
    for (int i = 0; i < THREADS; i++) pthread_create(&t[i], NULL, worker, NULL);
    for (int i = 0; i < THREADS; i++) pthread_join(t[i], NULL);

    long got = strcmp(mode, "atomic") == 0 ? atomic_load(&acounter) : counter;
    long want = (long)THREADS * ADDS;
    printf("mode=%-6s expected %ld, got %ld, lost %ld updates\n",
           mode, want, got, want - got);
    return 0;
}
