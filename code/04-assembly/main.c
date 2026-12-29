/* main.c - calls a function written in assembly (add_numbers.asm) */
#include <stdio.h>

long add_numbers(long a, long b);   /* declared here, defined in assembly */

int main(void) {
    long result = add_numbers(40, 2);
    printf("add_numbers(40, 2) = %ld\n", result);
    printf("add_numbers(-7, 10) = %ld\n", add_numbers(-7, 10));
    return 0;
}
