# Build and run the boot sector.
boot.bin: boot.asm
	nasm -f bin boot.asm -o boot.bin

run: boot.bin
	qemu-system-i386 -drive format=raw,file=boot.bin

check: boot.bin
	@stat -c 'size: %s bytes' boot.bin
	@printf 'last two bytes: '; tail -c 2 boot.bin | od -An -tx1

clean:
	rm -f boot.bin
