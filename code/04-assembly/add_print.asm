; add_print.asm - add 3 + 4 and PRINT the single digit answer
; Build: nasm -f elf64 add_print.asm -o add_print.o && ld add_print.o -o add_print
; Run:   ./add_print       -> prints "3 + 4 = 7"

section .data
    prefix     db  "3 + 4 = "
    prefix_len equ $ - prefix

section .bss
    digit   resb 2           ; reserve 2 bytes: the digit and a newline

section .text
    global _start

_start:
    mov  rax, 3
    add  rax, 4              ; rax = 7 (a number, not a character)

    add  rax, '0'            ; '0' is 48 in ASCII, so 7 + 48 = 55 = '7'
    mov  [digit], al         ; store the low byte of rax into memory
    mov  byte [digit+1], 10  ; newline after it

    mov  rax, 1              ; write(1, prefix, prefix_len)
    mov  rdi, 1
    mov  rsi, prefix
    mov  rdx, prefix_len
    syscall

    mov  rax, 1              ; write(1, digit, 2)
    mov  rdi, 1
    mov  rsi, digit
    mov  rdx, 2
    syscall

    mov  rax, 60             ; exit(0)
    xor  rdi, rdi            ; xor a register with itself = 0 (a common trick)
    syscall
