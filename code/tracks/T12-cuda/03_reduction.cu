// 03_reduction.cu: sum 16M numbers. Each block sums its slice in shared memory
// with a tree (halving the active threads each step), then one atomicAdd per block.
// Build: nvcc -O2 03_reduction.cu -o reduction && ./reduction
#include <cstdio>
#include <cstdlib>
#include <cuda_runtime.h>

#define THREADS 256
#define CHECK(call) do { cudaError_t e = (call); if (e != cudaSuccess) { \
    fprintf(stderr, "CUDA error %s at %s:%d\n", cudaGetErrorString(e), __FILE__, __LINE__); \
    exit(1); } } while (0)

__global__ void block_sum(const float *in, float *out, int n) {
    __shared__ float s[THREADS];
    int tid = threadIdx.x;
    int i = blockIdx.x * blockDim.x * 2 + tid;      // each thread first adds TWO inputs

    float v = 0.0f;
    if (i < n) v += in[i];
    if (i + blockDim.x < n) v += in[i + blockDim.x];
    s[tid] = v;
    __syncthreads();

    // tree: 256 -> 128 -> 64 -> ... -> 1 partial sums
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride)
            s[tid] += s[tid + stride];
        __syncthreads();
    }
    if (tid == 0)
        atomicAdd(out, s[0]);       // combine block results safely
}

int main() {
    const int n = 1 << 24;
    size_t bytes = n * sizeof(float);
    float *h = (float *)malloc(bytes);
    for (int i = 0; i < n; i++) h[i] = 1.0f;     // the answer must be exactly n

    float *d_in, *d_out, result = 0.0f;
    CHECK(cudaMalloc(&d_in, bytes));
    CHECK(cudaMalloc(&d_out, sizeof(float)));
    CHECK(cudaMemcpy(d_in, h, bytes, cudaMemcpyHostToDevice));
    CHECK(cudaMemset(d_out, 0, sizeof(float)));

    int blocks = (n + THREADS * 2 - 1) / (THREADS * 2);
    block_sum<<<blocks, THREADS>>>(d_in, d_out, n);
    CHECK(cudaGetLastError());
    CHECK(cudaMemcpy(&result, d_out, sizeof(float), cudaMemcpyDeviceToHost));

    printf("blocks=%d  sum=%.0f  expected=%d\n", blocks, result, n);
    cudaFree(d_in); cudaFree(d_out); free(h);
    return 0;
}
