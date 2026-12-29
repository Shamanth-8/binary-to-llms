/* 04_semaphore.c: producer and consumer sharing a small buffer.
   Two counting semaphores track free slots and filled slots; a mutex
   protects the buffer itself.
   Build: gcc -Wall -O2 -pthread 04_semaphore.c -o sem && ./sem       */
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>

#define SLOTS 4
#define ITEMS 10

static int buf[SLOTS];
static int in = 0, out = 0;
static sem_t empty_slots, full_slots;
static pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;

static void *producer(void *a) {
    (void)a;
    for (int i = 1; i <= ITEMS; i++) {
        sem_wait(&empty_slots);         /* wait for a free slot */
        pthread_mutex_lock(&m);
        buf[in] = i * i; in = (in + 1) % SLOTS;
        pthread_mutex_unlock(&m);
        sem_post(&full_slots);          /* one more item ready */
    }
    return NULL;
}

static void *consumer(void *a) {
    (void)a;
    long sum = 0;
    for (int i = 0; i < ITEMS; i++) {
        sem_wait(&full_slots);          /* wait for an item */
        pthread_mutex_lock(&m);
        int v = buf[out]; out = (out + 1) % SLOTS;
        pthread_mutex_unlock(&m);
        sem_post(&empty_slots);
        printf("consumed %d\n", v);
        sum += v;
    }
    printf("sum of squares 1..%d = %ld (expected 385)\n", ITEMS, sum);
    return NULL;
}

int main(void) {
    sem_init(&empty_slots, 0, SLOTS);   /* all slots start free */
    sem_init(&full_slots, 0, 0);        /* nothing to consume yet */
    pthread_t p, c;
    pthread_create(&p, NULL, producer, NULL);
    pthread_create(&c, NULL, consumer, NULL);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    return 0;
}
