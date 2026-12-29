; ifelse.asm - compare two numbers and print which is bigger
; Build: nasm -f elf64 ifelse.asm -o ifelse.o && ld ifelse.o -o ifelse && ./ifelse
; Python version:
;     a, b = 17, 25
;     if a > b: print("a is bigger")
;     else:     print("b is bigger (or equal)")

section .data
    msg_a     db  "a is bigger", 10
    msg_a_len equ $ - msg_a
    msg_b     db  "b is bigger (or equal)", 10
    msg_b_len equ $ - msg_b

section .text
    global _start

_start:
    mov  rax, 17               ; a
    mov  rbx, 25               ; b

    cmp  rax, rbx              ; compare a with b (sets the flags)
    jg   .a_bigger             ; jump if a > b (signed "greater")

.b_bigger:                     ; the "else" branch
    mov  rsi, msg_b
    mov  rdx, msg_b_len
    jmp  .print                ; skip over the "if" branch

.a_bigger:                     ; the "if" branch
    mov  rsi, msg_a
    mov  rdx, msg_a_len

.print:                        ; both branches meet here
    mov  rax, 1                ; write(1, rsi, rdx)
    mov  rdi, 1
    syscall

    mov  rax, 60
    xor  rdi, rdi
    syscall
