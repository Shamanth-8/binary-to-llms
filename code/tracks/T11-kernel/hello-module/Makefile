# Out-of-tree module build. Needs the headers for your running kernel:
#   Debian/Ubuntu: sudo apt install build-essential linux-headers-$(uname -r)
#   Fedora:        sudo dnf install kernel-devel-$(uname -r)
obj-m += hello.o

KDIR ?= /lib/modules/$(shell uname -r)/build

all:
	$(MAKE) -C $(KDIR) M=$(CURDIR) modules

clean:
	$(MAKE) -C $(KDIR) M=$(CURDIR) clean
