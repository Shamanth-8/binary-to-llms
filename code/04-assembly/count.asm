; count.asm - a loop that prints 0 to 9, one per line
; Build: nasm -f elf64 count.asm -o count.o && ld count.o -o count && ./count

section .bss
    buf  resb 2                ; one digit + newline

section .text
    global _start

_start:
    mov  rbx, 0                ; rbx is our counter i = 0
                               ; (rbx survives syscalls; rcx and r11 do not)
.loop:
    mov  rax, rbx
    add  rax, '0'              ; turn the number into its character
    mov  [buf], al
    mov  byte [buf+1], 10      ; newline

    mov  rax, 1                ; write(1, buf, 2)
    mov  rdi, 1
    mov  rsi, buf
    mov  rdx, 2
    syscall

    inc  rbx                   ; i = i + 1
    cmp  rbx, 10               ; compare i with 10
    jl   .loop                 ; jump back if i < 10

    mov  rax, 60               ; exit(0)
    xor  rdi, rdi
    syscall
