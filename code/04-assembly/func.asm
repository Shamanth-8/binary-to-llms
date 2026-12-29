; func.asm - write a function, call it twice, return from it
; Build: nasm -f elf64 func.asm -o func.o && ld func.o -o func && ./func

section .data
    line1     db  "Functions in assembly", 10
    line1_len equ $ - line1
    line2     db  "are just call and ret", 10
    line2_len equ $ - line2

section .text
    global _start

; print(rsi = address, rdx = length)
; A function is just a label. "call" pushes the return address on the
; stack and jumps here. "ret" pops that address and jumps back.
print:
    push rbp                   ; save the caller's base pointer
    mov  rbp, rsp              ; set up our own stack frame
    mov  rax, 1                ; write(1, rsi, rdx)
    mov  rdi, 1
    syscall
    pop  rbp                   ; restore the caller's base pointer
    ret                        ; jump back to the instruction after "call"

_start:
    mov  rsi, line1
    mov  rdx, line1_len
    call print

    mov  rsi, line2
    mov  rdx, line2_len
    call print

    mov  rax, 60
    xor  rdi, rdi
    syscall
