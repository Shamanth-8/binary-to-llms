/* 07_pointers.c - pointers, slowly */
#include <stdio.h>

void double_it(int *p) {        /* p holds the ADDRESS of an int */
    *p = *p * 2;                /* *p means "the int at that address" */
}

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 10;
    int *p = &x;                /* & means "address of" */

    printf("x        = %d\n", x);
    printf("&x       = %p  (where x lives)\n", (void *)&x);
    printf("p        = %p  (same address)\n", (void *)p);
    printf("*p       = %d  (follow the pointer)\n", *p);

    *p = 25;                    /* change x through the pointer */
    printf("after *p = 25, x = %d\n", x);

    double_it(&x);              /* pass the address, so the function can change x */
    printf("after double_it(&x), x = %d\n", x);

    int a = 1, b = 2;
    swap(&a, &b);
    printf("after swap, a = %d, b = %d\n", a, b);

    /* Arrays and pointers: the array name acts like a pointer to element 0 */
    int nums[3] = {100, 200, 300};
    int *q = nums;
    printf("nums[1] = %d, *(q + 1) = %d\n", nums[1], *(q + 1));
    printf("q = %p, q + 1 = %p (moved %zu bytes)\n",
           (void *)q, (void *)(q + 1), sizeof(int));

    int *nothing = NULL;        /* NULL: points nowhere. Never use *nothing! */
    if (nothing == NULL) {
        printf("nothing is NULL, so we do not follow it\n");
    }
    return 0;
}
