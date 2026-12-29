// 04_streams.cu: overlap copies and compute by splitting work across streams.
// While stream 1 computes chunk 1, stream 2 can already be copying chunk 2.
// Build: nvcc -O2 04_streams.cu -o streams && ./streams
#include <cstdio>
#include <cstdlib>
#include <cuda_runtime.h>

#define CHECK(call) do { cudaError_t e = (call); if (e != cudaSuccess) { \
    fprintf(stderr, "CUDA error %s at %s:%d\n", cudaGetErrorString(e), __FILE__, __LINE__); \
    exit(1); } } while (0)

__global__ void scale_add(float *x, int n, float a, float b) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) x[i] = a * x[i] + b;
}

int main() {
    const int n = 1 << 24, NSTREAMS = 4, chunk = n / NSTREAMS;
    size_t bytes = n * sizeof(float), cbytes = chunk * sizeof(float);

    float *h;                                   // pinned (page-locked) host memory:
    CHECK(cudaMallocHost(&h, bytes));           // needed for truly asynchronous copies
    for (int i = 0; i < n; i++) h[i] = 1.0f;
    float *d;
    CHECK(cudaMalloc(&d, bytes));

    cudaStream_t s[NSTREAMS];
    for (int k = 0; k < NSTREAMS; k++) CHECK(cudaStreamCreate(&s[k]));

    for (int k = 0; k < NSTREAMS; k++) {        // copy in, compute, copy out, per chunk
        int off = k * chunk;
        CHECK(cudaMemcpyAsync(d + off, h + off, cbytes, cudaMemcpyHostToDevice, s[k]));
        scale_add<<<(chunk + 255) / 256, 256, 0, s[k]>>>(d + off, chunk, 3.0f, 1.0f);
        CHECK(cudaMemcpyAsync(h + off, d + off, cbytes, cudaMemcpyDeviceToHost, s[k]));
    }
    CHECK(cudaDeviceSynchronize());             // wait for every stream

    int bad = 0;
    for (int i = 0; i < n; i++) if (h[i] != 4.0f) bad++;
    printf("streams=%d  h[0]=%.1f  wrong=%d\n", NSTREAMS, h[0], bad);

    for (int k = 0; k < NSTREAMS; k++) cudaStreamDestroy(s[k]);
    cudaFree(d); cudaFreeHost(h);
    return 0;
}
