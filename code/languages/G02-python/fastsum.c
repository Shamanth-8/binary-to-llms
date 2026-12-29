/* fastsum.c : a tiny C function that Python calls through ctypes (09_call_c.py).
   Build:  gcc -O2 -shared -fPIC fastsum.c -o libfastsum.so     (Linux)
           clang -O2 -shared fastsum.c -o libfastsum.dylib       (macOS)      */
#include <stdint.h>

/* Sum of i*i % 7 for i in 0..n-1, the same work as cpu_task in 07_concurrency.py */
int64_t cpu_task(int64_t n) {
    int64_t total = 0;
    for (int64_t i = 0; i < n; i++) {
        total += i * i % 7;
    }
    return total;
}
