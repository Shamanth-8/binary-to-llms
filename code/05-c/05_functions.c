/* 05_functions.c - declaring, defining and calling functions */
#include <stdio.h>

/* Prototypes: tell the compiler the function exists before main uses it */
int add(int a, int b);
double average(int a, int b);
long factorial(int n);
void try_to_change(int x);

int main(void) {
    printf("add(2, 3) = %d\n", add(2, 3));
    printf("average(7, 8) = %.1f\n", average(7, 8));
    printf("factorial(10) = %ld\n", factorial(10));

    int value = 5;
    try_to_change(value);
    printf("value after try_to_change: %d (C passes a copy)\n", value);
    return 0;
}

int add(int a, int b) {
    return a + b;
}

double average(int a, int b) {
    return (a + b) / 2.0;      /* 2.0 makes it decimal division */
}

long factorial(int n) {        /* a function that calls itself (recursion) */
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

void try_to_change(int x) {    /* void = returns nothing */
    x = 999;                   /* changes only the local copy */
    printf("inside try_to_change, x = %d\n", x);
}
