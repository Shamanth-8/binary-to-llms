/* 03_input.c - reading numbers with scanf */
#include <stdio.h>

int main(void) {
    int a, b;
    printf("Enter two whole numbers: ");
    /* scanf returns how many values it managed to read */
    if (scanf("%d %d", &a, &b) != 2) {
        printf("That was not two numbers.\n");
        return 1;
    }
    printf("%d + %d = %d\n", a, b, a + b);
    printf("%d / %d = %d (whole-number division)\n", a, b, b != 0 ? a / b : 0);
    printf("%d / %d = %.2f (as decimals)\n", a, b, b != 0 ? (double)a / b : 0.0);
    return 0;
}
