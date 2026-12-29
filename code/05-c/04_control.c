/* 04_control.c - if/else, for, while, switch */
#include <stdio.h>

int main(void) {
    int marks = 72;

    if (marks >= 90) {
        printf("Grade: O\n");
    } else if (marks >= 70) {
        printf("Grade: A\n");
    } else {
        printf("Grade: B or below\n");
    }

    printf("for loop:   ");
    for (int i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    printf("\n");

    printf("while loop: ");
    int n = 10;
    while (n > 0) {
        printf("%d ", n);
        n -= 3;
    }
    printf("\n");

    int day = 3;
    switch (day) {
        case 1:  printf("Monday\n");    break;
        case 2:  printf("Tuesday\n");   break;
        case 3:  printf("Wednesday\n"); break;
        default: printf("Some other day\n");
    }
    return 0;
}
