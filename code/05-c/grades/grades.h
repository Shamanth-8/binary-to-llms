/* grades.h - the "menu" of what grades.c offers. main.c includes this. */
#ifndef GRADES_H        /* include guard: stops this file being pasted in twice */
#define GRADES_H

#define NAME_LEN 32

typedef struct {
    char name[NAME_LEN];
    int  marks;
} Student;

typedef struct {
    Student *items;     /* a growable array on the heap */
    int count;
    int capacity;
} GradeBook;

void gb_init(GradeBook *gb);
void gb_free(GradeBook *gb);
int  gb_add(GradeBook *gb, const char *name, int marks);   /* 0 = ok, -1 = error */
int  gb_remove(GradeBook *gb, const char *name);           /* 0 = removed, -1 = not found */
void gb_print(const GradeBook *gb);
void gb_stats(const GradeBook *gb);
int  gb_load(GradeBook *gb, const char *path);
int  gb_save(const GradeBook *gb, const char *path);
char letter_grade(int marks);

#endif
