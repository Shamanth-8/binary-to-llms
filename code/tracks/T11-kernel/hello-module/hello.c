// SPDX-License-Identifier: GPL-2.0
/* hello.c: the smallest useful Linux kernel module.
   It runs inside the kernel, so it cannot use printf or the C library. */
#include <linux/init.h>
#include <linux/module.h>
#include <linux/kernel.h>

static int times = 1;
module_param(times, int, 0444);         /* insmod hello.ko times=3 */
MODULE_PARM_DESC(times, "How many times to say hello");

static int __init hello_init(void)
{
	int i;

	for (i = 0; i < times; i++)
		pr_info("hello: hello from the kernel (%d)\n", i + 1);
	return 0;                       /* non-zero would make insmod fail */
}

static void __exit hello_exit(void)
{
	pr_info("hello: goodbye from the kernel\n");
}

module_init(hello_init);
module_exit(hello_exit);

MODULE_LICENSE("GPL");
MODULE_AUTHOR("Binary to LLMs reader");
MODULE_DESCRIPTION("Hello world loadable kernel module");
