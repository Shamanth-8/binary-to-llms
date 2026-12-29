; add.asm - add two numbers and return the answer as the exit code
; Build: nasm -f elf64 add.asm -o add.o && ld add.o -o add
; Run:   ./add ; echo $?      -> prints 42

section .text
    global _start

_start:
    mov  rax, 30         ; rax = 30
    mov  rbx, 12         ; rbx = 12
    add  rax, rbx        ; rax = rax + rbx = 42

    mov  rdi, rax        ; exit code = our answer
    mov  rax, 60         ; syscall 60 = exit
    syscall
