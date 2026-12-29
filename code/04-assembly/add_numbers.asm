; add_numbers.asm - an assembly function that C can call
; C sees it as:   long add_numbers(long a, long b);
; System V calling convention (Linux x86-64):
;   1st argument arrives in rdi, 2nd in rsi, return value goes in rax.
; Build together with main.c:
;   nasm -f elf64 add_numbers.asm -o add_numbers.o
;   gcc -Wall -Wextra main.c add_numbers.o -o call_from_c && ./call_from_c

section .text
    global add_numbers

add_numbers:
    mov  rax, rdi        ; rax = a
    add  rax, rsi        ; rax = a + b
    ret                  ; C reads the answer from rax

; Tell the linker this code does not need an executable stack
section .note.GNU-stack noalloc noexec nowrite progbits
