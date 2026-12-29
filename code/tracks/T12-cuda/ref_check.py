"""ref_check.py: CPU references for every .cu file in this folder.

There is no GPU where this manual was written, so each kernel's exact
index arithmetic (blockIdx, threadIdx, tiles, strides, bounds checks) is
replayed here with NumPy and compared with a plain NumPy answer. If the
indexing in a kernel were wrong, the replay would be wrong too.

Run: python3 ref_check.py      (needs only numpy)
"""
import numpy as np


def vector_add_replay(a, b, threads=256):
    n = len(a)
    blocks = (n + threads - 1) // threads          # same rounding as the .cu file
    c = np.zeros_like(a)
    tid = np.arange(threads)                        # every thread of one block at once
    for block_idx in range(blocks):
        i = block_idx * threads + tid               # i = blockIdx.x * blockDim.x + threadIdx.x
        ok = i < n                                  # if (i < n)
        c[i[ok]] = a[i[ok]] + b[i[ok]]
    return c, blocks


def matmul_tiled_replay(A, B, TILE=16):
    N = A.shape[0]
    C = np.zeros((N, N), dtype=np.float64)
    nb = (N + TILE - 1) // TILE
    ty, tx = np.meshgrid(np.arange(TILE), np.arange(TILE), indexing="ij")
    for by in range(nb):
        for bx in range(nb):
            row = by * TILE + ty
            col = bx * TILE + tx
            acc = np.zeros((TILE, TILE))
            for t in range(nb):
                a_col = t * TILE + tx
                b_row = t * TILE + ty
                # phase 1: every thread loads one element (0 outside the matrix)
                As = np.where((row < N) & (a_col < N), A[np.minimum(row, N - 1), np.minimum(a_col, N - 1)], 0.0)
                Bs = np.where((b_row < N) & (col < N), B[np.minimum(b_row, N - 1), np.minimum(col, N - 1)], 0.0)
                # __syncthreads(); phase 2: sum += As[ty][k] * Bs[k][tx]
                acc += As @ Bs
            ok = (row < N) & (col < N)
            C[row[ok], col[ok]] = acc[ok]
    return C


def reduction_replay(x, threads=256):
    n = len(x)
    blocks = (n + threads * 2 - 1) // (threads * 2)
    total = 0.0
    tid = np.arange(threads)
    for b in range(blocks):
        i = b * threads * 2 + tid
        s = np.where(i < n, x[np.minimum(i, n - 1)], 0.0)
        j = i + threads
        s = s + np.where(j < n, x[np.minimum(j, n - 1)], 0.0)
        stride = threads // 2
        while stride > 0:                           # the shared-memory tree
            s[:stride] = s[:stride] + s[stride:2 * stride]
            stride //= 2
        total += s[0]                               # atomicAdd(out, s[0])
    return total, blocks


def streams_replay(h, nstreams=4, a=3.0, b=1.0):
    chunk = len(h) // nstreams
    out = h.copy()
    for k in range(nstreams):
        off = k * chunk
        out[off:off + chunk] = a * out[off:off + chunk] + b
    return out


if __name__ == "__main__":
    n = 1 << 20
    a = np.arange(n, dtype=np.float32) * 0.5
    b = np.full(n, 2.0, dtype=np.float32)
    c, blocks = vector_add_replay(a, b)
    print(f"01 vector add : blocks={blocks}, c[10]={c[10]:.1f}, matches numpy: {np.array_equal(c, a + b)}")

    rng = np.random.default_rng(42)
    for N in (16, 37, 100):                         # 37 and 100 are not multiples of 16
        A, B = rng.random((N, N)), rng.random((N, N))
        err = np.abs(matmul_tiled_replay(A, B) - A @ B).max()
        print(f"02 tiled matmul N={N:3d}: max error vs numpy {err:.2e}")

    for n in (1 << 24, 1000, 777):
        x = rng.random(n) if n < 5000 else np.ones(n)
        s, blocks = reduction_replay(x)
        print(f"03 reduction n={n}: blocks={blocks}, sum={s:.6f}, numpy={x.sum():.6f}, ok={np.isclose(s, x.sum())}")

    h = np.ones(1 << 24, dtype=np.float32)
    out = streams_replay(h)
    print(f"04 streams    : out[0]={out[0]:.1f}, all equal 4.0: {bool((out == 4.0).all())}")
