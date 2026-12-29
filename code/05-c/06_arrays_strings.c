/* 06_arrays_strings.c - arrays and strings (which are just char arrays) */
#include <stdio.h>
#include <string.h>     /* strlen, strcpy, strcmp, strncat */

int main(void) {
    int marks[5] = {88, 92, 75, 64, 99};
    int count = sizeof(marks) / sizeof(marks[0]);   /* 20 bytes / 4 bytes = 5 */

    int sum = 0;
    for (int i = 0; i < count; i++) {   /* valid indexes are 0 to 4 */
        sum += marks[i];
    }
    printf("%d marks, average %.1f\n", count, (double)sum / count);

    /* A string is a char array that ends with the "null" character '\0' */
    char name[] = "Sham";               /* 5 bytes: S h a m \0 */
    printf("name = %s, strlen = %zu, sizeof = %zu\n", name, strlen(name), sizeof(name));

    for (int i = 0; name[i] != '\0'; i++) {
        printf("name[%d] = '%c' (%d)\n", i, name[i], name[i]);
    }

    char greeting[32];                  /* room for 31 chars + '\0' */
    strcpy(greeting, "Namaskara, ");
    strncat(greeting, name, sizeof(greeting) - strlen(greeting) - 1);
    printf("%s\n", greeting);

    /* Compare strings with strcmp, never with == */
    if (strcmp(name, "Sham") == 0) {
        printf("strcmp says the strings match\n");
    }
    return 0;
}
