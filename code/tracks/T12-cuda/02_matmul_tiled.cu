// 02_matmul_tiled.cu: C = A x B for square N x N matrices, two ways.
//   naive: every thread reads a full row of A and column of B from global memory
//   tiled: a block loads TILE x TILE pieces into fast shared memory and reuses them
// Build: nvcc -O2 02_matmul_tiled.cu -o matmul && ./matmul
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <cuda_runtime.h>

#define TILE 16
#define CHECK(call) do { cudaError_t e = (call); if (e != cudaSuccess) { \
    fprintf(stderr, "CUDA error %s at %s:%d\n", cudaGetErrorString(e), __FILE__, __LINE__); \
    exit(1); } } while (0)

__global__ void matmul_naive(const float *A, const float *B, float *C, int N) {
    int row = blockIdx.y * blockDim.y + threadIdx.y;
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    if (row < N && col < N) {
        float sum = 0.0f;
        for (int k = 0; k < N; k++)
            sum += A[row * N + k] * B[k * N + col];
        C[row * N + col] = sum;
    }
}

__global__ void matmul_tiled(const float *A, const float *B, float *C, int N) {
    __shared__ float As[TILE][TILE];   // shared by all threads in this block
    __shared__ float Bs[TILE][TILE];

    int tx = threadIdx.x, ty = threadIdx.y;
    int row = blockIdx.y * TILE + ty;
    int col = blockIdx.x * TILE + tx;
    float sum = 0.0f;

    for (int t = 0; t < (N + TILE - 1) / TILE; t++) {   // walk along the shared dimension
        int a_col = t * TILE + tx;
        int b_row = t * TILE + ty;
        // each thread loads ONE element of each tile (0 if outside the matrix)
        As[ty][tx] = (row < N && a_col < N) ? A[row * N + a_col] : 0.0f;
        Bs[ty][tx] = (b_row < N && col < N) ? B[b_row * N + col] : 0.0f;
        __syncthreads();               // wait until the whole tile is loaded

        for (int k = 0; k < TILE; k++)
            sum += As[ty][k] * Bs[k][tx];   // every value is reused TILE times
        __syncthreads();               // wait before the tile is overwritten
    }
    if (row < N && col < N)
        C[row * N + col] = sum;
}

int main() {
    const int N = 1000;                // deliberately not a multiple of TILE
    size_t bytes = (size_t)N * N * sizeof(float);
    float *hA = (float *)malloc(bytes), *hB = (float *)malloc(bytes);
    float *hC1 = (float *)malloc(bytes), *hC2 = (float *)malloc(bytes);
    srand(42);
    for (int i = 0; i < N * N; i++) { hA[i] = rand() / (float)RAND_MAX; hB[i] = rand() / (float)RAND_MAX; }

    float *dA, *dB, *dC;
    CHECK(cudaMalloc(&dA, bytes)); CHECK(cudaMalloc(&dB, bytes)); CHECK(cudaMalloc(&dC, bytes));
    CHECK(cudaMemcpy(dA, hA, bytes, cudaMemcpyHostToDevice));
    CHECK(cudaMemcpy(dB, hB, bytes, cudaMemcpyHostToDevice));

    dim3 threads(TILE, TILE);                               // 256 threads in a 16 x 16 square
    dim3 blocks((N + TILE - 1) / TILE, (N + TILE - 1) / TILE);

    cudaEvent_t start, stop;                                // GPU-side timers
    cudaEventCreate(&start); cudaEventCreate(&stop);
    float ms_naive, ms_tiled;

    cudaEventRecord(start);
    matmul_naive<<<blocks, threads>>>(dA, dB, dC, N);
    cudaEventRecord(stop); CHECK(cudaEventSynchronize(stop));
    cudaEventElapsedTime(&ms_naive, start, stop);
    CHECK(cudaMemcpy(hC1, dC, bytes, cudaMemcpyDeviceToHost));

    cudaEventRecord(start);
    matmul_tiled<<<blocks, threads>>>(dA, dB, dC, N);
    cudaEventRecord(stop); CHECK(cudaEventSynchronize(stop));
    cudaEventElapsedTime(&ms_tiled, start, stop);
    CHECK(cudaMemcpy(hC2, dC, bytes, cudaMemcpyDeviceToHost));

    // spot-check 5 entries against a plain CPU loop
    double max_err = 0;
    for (int s = 0; s < 5; s++) {
        int r = (s * 211) % N, c = (s * 389) % N;
        double ref = 0;
        for (int k = 0; k < N; k++) ref += (double)hA[r * N + k] * hB[k * N + c];
        max_err = fmax(max_err, fabs(ref - hC1[r * N + c]));
        max_err = fmax(max_err, fabs(ref - hC2[r * N + c]));
    }
    printf("naive %.2f ms, tiled %.2f ms, max error vs CPU %.2e\n", ms_naive, ms_tiled, max_err);

    cudaFree(dA); cudaFree(dB); cudaFree(dC);
    free(hA); free(hB); free(hC1); free(hC2);
    return 0;
}
