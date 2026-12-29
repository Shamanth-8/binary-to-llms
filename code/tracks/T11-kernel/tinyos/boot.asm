; boot.asm: a 512-byte boot sector that switches an x86 PC from 16-bit
; real mode to 32-bit protected mode and writes to VGA text memory.
; Build:  nasm -f bin boot.asm -o boot.bin
; Run:    qemu-system-i386 -drive format=raw,file=boot.bin

[org 0x7c00]                    ; the BIOS loads us at address 0x7C00
[bits 16]

start:
    cli                         ; no interrupts while we set up
    xor ax, ax
    mov ds, ax                  ; data segment = 0
    mov es, ax
    mov ss, ax
    mov sp, 0x7c00              ; stack grows down from just below our code
    sti

    mov si, msg_real            ; print with the BIOS while we still can
    call print16

    in al, 0x92                 ; enable the A20 line ("fast A20" method)
    or al, 2                    ; so addresses above 1 MB are not wrapped
    out 0x92, al

    cli                         ; BIOS interrupts do not work in protected mode
    lgdt [gdt_descriptor]       ; tell the CPU where our segment table is
    mov eax, cr0
    or eax, 1                   ; set the PE (protection enable) bit
    mov cr0, eax
    jmp CODE_SEG:protected_mode ; far jump reloads CS and flushes the pipeline

; print16: print the zero-terminated string at DS:SI using BIOS int 0x10
print16:
    mov ah, 0x0e                ; "teletype output" function
.next:
    lodsb                       ; al = [si], si = si + 1
    test al, al
    jz .done
    int 0x10
    jmp .next
.done:
    ret

; ---- Global Descriptor Table: null, code and data segments, flat 4 GB ----
gdt_start:
    dq 0                        ; the mandatory null descriptor
gdt_code:                       ; base 0, limit 0xFFFFF, 4 KB pages, 32-bit, code
    dw 0xffff, 0x0000
    db 0x00, 10011010b, 11001111b, 0x00
gdt_data:                       ; same, but data (read and write)
    dw 0xffff, 0x0000
    db 0x00, 10010010b, 11001111b, 0x00
gdt_end:

gdt_descriptor:
    dw gdt_end - gdt_start - 1  ; size of the table minus one
    dd gdt_start                ; where it starts

CODE_SEG equ gdt_code - gdt_start   ; 0x08
DATA_SEG equ gdt_data - gdt_start   ; 0x10

[bits 32]
protected_mode:
    mov ax, DATA_SEG            ; load every data segment register
    mov ds, ax
    mov es, ax
    mov fs, ax
    mov gs, ax
    mov ss, ax
    mov esp, 0x90000

    mov esi, msg_prot
    mov edi, 0xb8000 + 160*2    ; VGA text memory, row 2 (80 columns x 2 bytes)
.loop:
    lodsb
    test al, al
    jz .hang
    mov ah, 0x2f                ; attribute: white text on green
    mov [edi], ax               ; character byte then colour byte
    add edi, 2
    jmp .loop
.hang:
    hlt                         ; nothing left to do; halt forever
    jmp .hang

msg_real db "Booting in 16-bit real mode...", 13, 10, 0
msg_prot db "Hello from 32-bit protected mode!", 0

times 510 - ($ - $$) db 0       ; pad to 510 bytes
dw 0xaa55                       ; boot signature: bytes 0x55 0xAA at the end
