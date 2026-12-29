; hello.asm - print "Hello, world!" and exit (Linux x86-64, NASM)
; Build: nasm -f elf64 hello.asm -o hello.o && ld hello.o -o hello && ./hello

section .data
    msg     db  "Hello, world!", 10   ; the text, then 10 = newline
    msg_len equ $ - msg               ; length = here minus start of msg (14)

section .text
    global _start                     ; tell the linker where the program starts

_start:
    ; write(1, msg, msg_len)
    mov  rax, 1          ; syscall number 1 = write
    mov  rdi, 1          ; arg 1: file descriptor 1 = standard output
    mov  rsi, msg        ; arg 2: address of the text
    mov  rdx, msg_len    ; arg 3: how many bytes
    syscall              ; ask the Linux kernel to do it

    ; exit(0)
    mov  rax, 60         ; syscall number 60 = exit
    mov  rdi, 0          ; exit code 0 = success
    syscall
