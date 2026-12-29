"""05_numba_cuda.py: CUDA kernels written in Python with Numba.

On a machine with an NVIDIA GPU:   pip install numba numpy ; python 05_numba_cuda.py
With NO GPU, Numba can simulate CUDA on the CPU (slow, but it checks the logic,
including shared memory and syncthreads):
    NUMBA_ENABLE_CUDASIM=1 python 05_numba_cuda.py
"""
import math
import numpy as np
from numba import cuda, float32

TILE = 16


@cuda.jit
def vector_add(a, b, c):
    i = cuda.grid(1)                    # = blockIdx.x * blockDim.x + threadIdx.x
    if i < c.size:
        c[i] = a[i] + b[i]


@cuda.jit
def matmul_tiled(A, B, C):
    As = cuda.shared.array((TILE, TILE), dtype=float32)
    Bs = cuda.shared.array((TILE, TILE), dtype=float32)
    tx, ty = cuda.threadIdx.x, cuda.threadIdx.y
    row = cuda.blockIdx.y * TILE + ty
    col = cuda.blockIdx.x * TILE + tx
    N = A.shape[0]
    acc = float32(0.0)
    for t in range((N + TILE - 1) // TILE):
        a_col = t * TILE + tx
        b_row = t * TILE + ty
        As[ty, tx] = A[row, a_col] if (row < N and a_col < N) else 0.0
        Bs[ty, tx] = B[b_row, col] if (b_row < N and col < N) else 0.0
        cuda.syncthreads()
        for k in range(TILE):
            acc += As[ty, k] * Bs[k, tx]
        cuda.syncthreads()
    if row < N and col < N:
        C[row, col] = acc


if __name__ == "__main__":
    n = 10_000
    a = np.arange(n, dtype=np.float32)
    b = np.ones(n, dtype=np.float32)
    d_a, d_b = cuda.to_device(a), cuda.to_device(b)       # copy to the GPU
    d_c = cuda.device_array_like(a)
    threads = 256
    blocks = math.ceil(n / threads)
    vector_add[blocks, threads](d_a, d_b, d_c)            # launch: [grid, block]
    c = d_c.copy_to_host()
    print("vector add ok:", np.allclose(c, a + b))

    N = 40                                                # small: the simulator is slow
    rng = np.random.default_rng(0)
    A = rng.random((N, N)).astype(np.float32)
    B = rng.random((N, N)).astype(np.float32)
    C = np.zeros((N, N), dtype=np.float32)
    grid = (math.ceil(N / TILE), math.ceil(N / TILE))
    matmul_tiled[grid, (TILE, TILE)](A, B, C)             # numpy arrays are copied for you
    print("tiled matmul max error:", float(np.abs(C - A @ B).max()))
