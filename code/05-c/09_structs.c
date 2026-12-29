/* 09_structs.c - grouping data with struct */
#include <stdio.h>
#include <string.h>

typedef struct {
    char name[32];
    int  roll;
    float cgpa;
} Student;

void print_student(const Student *s) {     /* pass a pointer: no big copy */
    printf("%-8s roll %3d  cgpa %.1f\n", s->name, s->roll, s->cgpa);
}

void bump_cgpa(Student *s, float amount) {
    s->cgpa += amount;                     /* s->cgpa is short for (*s).cgpa */
}

int main(void) {
    Student a = {"Asha", 1, 8.2f};
    Student b;
    strcpy(b.name, "Ravi");
    b.roll = 2;
    b.cgpa = 7.4f;

    Student class_list[] = {a, b, {"Meera", 3, 9.1f}};
    int n = sizeof(class_list) / sizeof(class_list[0]);

    bump_cgpa(&class_list[1], 0.3f);
    for (int i = 0; i < n; i++) {
        print_student(&class_list[i]);
    }
    printf("sizeof(Student) = %zu bytes\n", sizeof(Student));
    return 0;
}
