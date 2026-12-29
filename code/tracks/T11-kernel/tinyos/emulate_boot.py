"""emulate_boot.py: run boot.bin in the Unicorn CPU emulator when QEMU is not available.

Fakes BIOS int 0x10 (prints the characters), starts in 16-bit real mode at 0x7C00,
then reads row 2 of VGA text memory to see what protected mode wrote.
Usage:  python3 -m venv .venv && .venv/bin/pip install unicorn
        .venv/bin/python emulate_boot.py boot.bin
"""
import sys
from unicorn import *
from unicorn.x86_const import *
code = open(sys.argv[1],'rb').read()
mu = Uc(UC_ARCH_X86, UC_MODE_16)
mu.mem_map(0, 2*1024*1024)
mu.mem_write(0x7c00, code)
out = []
def hook_intr(uc, intno, ud):
    if intno == 0x10:
        al = uc.reg_read(UC_X86_REG_AX) & 0xff
        out.append(chr(al))
    else:
        print("int", intno); uc.emu_stop()
mu.hook_add(UC_HOOK_INTR, hook_intr)
def hook_in(uc, port, size, ud): return 0
def hook_out(uc, port, size, val, ud): pass
mu.hook_add(UC_HOOK_INSN, hook_in, None, 1, 0, UC_X86_INS_IN)
mu.hook_add(UC_HOOK_INSN, hook_out, None, 1, 0, UC_X86_INS_OUT)
try:
    mu.emu_start(0x7c00, 0x10000, count=5000)
except UcError as e:
    print("stopped:", e)
print("BIOS output:", repr(''.join(out)))
print("CR0:", hex(mu.reg_read(UC_X86_REG_CR0)), "EIP:", hex(mu.reg_read(UC_X86_REG_EIP)))
vga = mu.mem_read(0xb8000+320, 80)
print("VGA row 2:", bytes(vga[0::2]).decode(errors='replace'), "attr", hex(vga[1]))
