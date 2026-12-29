# Makefile for Lesson 5 examples. "make" builds all, "make clean" tidies up.
CC = gcc
CFLAGS = -std=c17 -Wall -Wextra -g

PROGS = 01_hello 02_sizes 03_input 04_control 05_functions 06_arrays_strings \
        07_pointers 08_malloc 09_structs 10_fileio

all: $(PROGS) bugs

%: %.c
	$(CC) $(CFLAGS) $< -o $@

# The bug demo is built with AddressSanitizer switched on
bugs: 11_bugs.c
	$(CC) $(CFLAGS) -fsanitize=address $< -o $@

clean:
	rm -f $(PROGS) bugs notes.txt

.PHONY: all clean
