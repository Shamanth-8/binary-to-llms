/* 02_sizes.c - variables, types and how many bytes each one uses */
#include <stdio.h>
#include <stdint.h>     /* fixed-size types like int32_t */
#include <stdbool.h>    /* bool, true, false */

int main(void) {
    char   letter = 'A';
    int    age = 21;
    long   big = 8000000000L;
    float  cgpa = 7.6f;
    double pi = 3.141592653589793;
    bool   graduating = true;
    int32_t exactly_32_bits = -5;

    printf("letter = %c (stored as the number %d)\n", letter, letter);
    printf("age = %d, big = %ld\n", age, big);
    printf("cgpa = %.1f, pi = %.5f\n", cgpa, pi);
    printf("graduating = %d, exactly_32_bits = %d\n", graduating, exactly_32_bits);

    printf("\nType      bytes\n");
    printf("char      %zu\n", sizeof(char));
    printf("int       %zu\n", sizeof(int));
    printf("long      %zu\n", sizeof(long));
    printf("float     %zu\n", sizeof(float));
    printf("double    %zu\n", sizeof(double));
    printf("bool      %zu\n", sizeof(bool));
    printf("int32_t   %zu\n", sizeof(int32_t));
    printf("pointer   %zu\n", sizeof(int *));
    return 0;
}
