// 01_vector_add.cu: the "hello world" of CUDA. c[i] = a[i] + b[i] for 1M floats.
// Build and run (needs an NVIDIA GPU and the CUDA toolkit):
//   nvcc -O2 01_vector_add.cu -o vector_add && ./vector_add
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cuda_runtime.h>

// Check every CUDA call; errors are otherwise silent.
#define CHECK(call) do { cudaError_t e = (call); if (e != cudaSuccess) { \
    fprintf(stderr, "CUDA error %s at %s:%d\n", cudaGetErrorString(e), __FILE__, __LINE__); \
    exit(1); } } while (0)

// __global__ = runs on the GPU, called from the CPU. One thread per element.
__global__ void vector_add(const float *a, const float *b, float *c, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;   // this thread's global index
    if (i < n)                                       // the last block may stick out past n
        c[i] = a[i] + b[i];
}

int main() {
    const int n = 1 << 20;                     // 1,048,576 elements
    size_t bytes = n * sizeof(float);

    float *h_a = (float *)malloc(bytes), *h_b = (float *)malloc(bytes), *h_c = (float *)malloc(bytes);
    for (int i = 0; i < n; i++) { h_a[i] = i * 0.5f; h_b[i] = 2.0f; }

    float *d_a, *d_b, *d_c;                    // d_ = device (GPU) memory
    CHECK(cudaMalloc(&d_a, bytes));
    CHECK(cudaMalloc(&d_b, bytes));
    CHECK(cudaMalloc(&d_c, bytes));
    CHECK(cudaMemcpy(d_a, h_a, bytes, cudaMemcpyHostToDevice));
    CHECK(cudaMemcpy(d_b, h_b, bytes, cudaMemcpyHostToDevice));

    int threads = 256;                         // threads per block (a multiple of 32)
    int blocks = (n + threads - 1) / threads;  // round up so every element is covered
    vector_add<<<blocks, threads>>>(d_a, d_b, d_c, n);
    CHECK(cudaGetLastError());                 // catches a bad launch
    CHECK(cudaMemcpy(h_c, d_c, bytes, cudaMemcpyDeviceToHost));   // also waits for the kernel

    int errors = 0;
    for (int i = 0; i < n; i++)
        if (fabsf(h_c[i] - (i * 0.5f + 2.0f)) > 1e-3f) errors++;
    printf("blocks=%d threads=%d  c[10]=%.1f  errors=%d\n", blocks, threads, h_c[10], errors);

    cudaFree(d_a); cudaFree(d_b); cudaFree(d_c);
    free(h_a); free(h_b); free(h_c);
    return errors != 0;
}
