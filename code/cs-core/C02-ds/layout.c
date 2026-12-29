/* CS Core 2: where things live in memory.
   An array is one contiguous block; linked list nodes are scattered.
   Build: gcc -std=c17 -Wall -Wextra -O0 layout.c -o layout && ./layout */
#include <stdio.h>
#include <stdlib.h>

struct Node {            /* one linked list node */
    int value;           /* 4 bytes */
    struct Node *next;   /* 8 bytes on a 64-bit machine, plus padding */
};

int main(void) {
    int arr[4] = {10, 20, 30, 40};
    printf("array: each int is %zu bytes\n", sizeof(int));
    for (int i = 0; i < 4; i++)
        printf("  arr[%d] at %p\n", i, (void *)&arr[i]);   /* addresses step by 4 */

    printf("linked list: each node is %zu bytes (value + pointer + padding)\n",
           sizeof(struct Node));
    struct Node *head = NULL;
    void *junk[4];
    for (int i = 3; i >= 0; i--) {
        struct Node *n = malloc(sizeof *n);
        if (!n) return 1;
        n->value = arr[i];
        n->next = head;
        head = n;
        junk[i] = malloc(24);   /* other allocations in between, like a busy program */
    }
    for (struct Node *n = head; n; n = n->next)
        printf("  node %d at %p\n", n->value, (void *)n);   /* gaps between nodes */

    while (head) { struct Node *next = head->next; free(head); head = next; }
    for (int i = 0; i < 4; i++) free(junk[i]);
    return 0;
}
