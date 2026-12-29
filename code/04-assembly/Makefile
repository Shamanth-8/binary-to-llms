# Makefile for Lesson 4 examples. Run "make" to build all, "make clean" to tidy up.
ASM_PROGS = hello add add_print count ifelse func
CFLAGS = -Wall -Wextra -g

all: $(ASM_PROGS) call_from_c square

# Pattern rule: foo.asm -> foo.o -> foo
%.o: %.asm
	nasm -f elf64 -g -F dwarf $< -o $@

$(ASM_PROGS): %: %.o
	ld $< -o $@

call_from_c: main.c add_numbers.o
	gcc $(CFLAGS) main.c add_numbers.o -o $@

square: square.c
	gcc $(CFLAGS) square.c -o $@

asm-listing: square.c
	gcc -O0 -S -masm=intel square.c -o square.s
	gcc -O2 -S -masm=intel square.c -o square-O2.s

clean:
	rm -f *.o *.s $(ASM_PROGS) call_from_c square

.PHONY: all clean asm-listing
