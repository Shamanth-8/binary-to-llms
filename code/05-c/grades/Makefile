# Makefile for the grade book project.
#   make         build ./grades
#   make asan    build with AddressSanitizer for bug hunting
#   make clean   remove build files (keeps grades.txt)
CC = gcc
CFLAGS = -std=c17 -Wall -Wextra -g
OBJS = main.o grades.o

grades: $(OBJS)
	$(CC) $(CFLAGS) $(OBJS) -o grades

# Each .o depends on its .c AND on the header, so editing grades.h rebuilds both
main.o: main.c grades.h
	$(CC) $(CFLAGS) -c main.c

grades.o: grades.c grades.h
	$(CC) $(CFLAGS) -c grades.c

asan: CFLAGS += -fsanitize=address
asan: clean grades

clean:
	rm -f $(OBJS) grades

.PHONY: clean asan
