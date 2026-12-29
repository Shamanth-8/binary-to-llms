/* grades.c - the actual work: storing, printing, saving and loading students */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "grades.h"

void gb_init(GradeBook *gb) {
    gb->items = NULL;
    gb->count = 0;
    gb->capacity = 0;
}

void gb_free(GradeBook *gb) {
    free(gb->items);
    gb_init(gb);
}

int gb_add(GradeBook *gb, const char *name, int marks) {
    if (marks < 0 || marks > 100 || strlen(name) >= NAME_LEN) {
        return -1;
    }
    if (gb->count == gb->capacity) {               /* full: double the room */
        int new_cap = gb->capacity == 0 ? 4 : gb->capacity * 2;
        Student *bigger = realloc(gb->items, new_cap * sizeof(Student));
        if (bigger == NULL) return -1;
        gb->items = bigger;
        gb->capacity = new_cap;
    }
    Student *s = &gb->items[gb->count];
    strncpy(s->name, name, NAME_LEN - 1);
    s->name[NAME_LEN - 1] = '\0';                  /* strncpy may not add it */
    s->marks = marks;
    gb->count++;
    return 0;
}

int gb_remove(GradeBook *gb, const char *name) {
    for (int i = 0; i < gb->count; i++) {
        if (strcmp(gb->items[i].name, name) == 0) {
            /* shift everyone after i one place to the left */
            memmove(&gb->items[i], &gb->items[i + 1],
                    (gb->count - i - 1) * sizeof(Student));
            gb->count--;
            return 0;
        }
    }
    return -1;
}

char letter_grade(int marks) {
    if (marks >= 90) return 'O';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 40) return 'D';
    return 'F';
}

void gb_print(const GradeBook *gb) {
    if (gb->count == 0) {
        printf("No students yet. Try: ./grades add Asha 88\n");
        return;
    }
    printf("%-3s %-15s %5s %5s\n", "#", "Name", "Marks", "Grade");
    for (int i = 0; i < gb->count; i++) {
        const Student *s = &gb->items[i];
        printf("%-3d %-15s %5d %5c\n", i + 1, s->name, s->marks, letter_grade(s->marks));
    }
}

void gb_stats(const GradeBook *gb) {
    if (gb->count == 0) {
        printf("No students yet.\n");
        return;
    }
    int total = 0;
    const Student *best = &gb->items[0];
    const Student *worst = &gb->items[0];
    for (int i = 0; i < gb->count; i++) {
        const Student *s = &gb->items[i];
        total += s->marks;
        if (s->marks > best->marks) best = s;
        if (s->marks < worst->marks) worst = s;
    }
    printf("Students: %d\n", gb->count);
    printf("Average:  %.2f\n", (double)total / gb->count);
    printf("Highest:  %s (%d)\n", best->name, best->marks);
    printf("Lowest:   %s (%d)\n", worst->name, worst->marks);
}

int gb_load(GradeBook *gb, const char *path) {
    FILE *f = fopen(path, "r");
    if (f == NULL) return 0;                       /* no file yet: start empty */
    char name[NAME_LEN];
    int marks;
    while (fscanf(f, "%31s %d", name, &marks) == 2) {
        gb_add(gb, name, marks);
    }
    fclose(f);
    return 0;
}

int gb_save(const GradeBook *gb, const char *path) {
    FILE *f = fopen(path, "w");
    if (f == NULL) {
        perror("could not save");
        return -1;
    }
    for (int i = 0; i < gb->count; i++) {
        fprintf(f, "%s %d\n", gb->items[i].name, gb->items[i].marks);
    }
    fclose(f);
    return 0;
}
