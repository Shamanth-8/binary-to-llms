/* square.c - tiny C file to look at with gcc -S and objdump -d */
#include <stdio.h>

int square(int x) {
    return x * x;
}

int main(void) {
    int total = 0;
    for (int i = 1; i <= 3; i++) {
        total += square(i);
    }
    printf("total = %d\n", total);   /* 1 + 4 + 9 = 14 */
    return 0;
}
