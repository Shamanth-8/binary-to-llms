"""07_pytorch_cuda.py: how PyTorch uses the GPU, and a fair timing.

Runs anywhere: uses the GPU if PyTorch can see one, otherwise the CPU.
pip install torch   (on Colab it is preinstalled)
"""
import time
import torch

device = "cuda" if torch.cuda.is_available() else "cpu"
print("device:", device)
if device == "cuda":
    print("GPU:", torch.cuda.get_device_name(0))

N = 4096
a = torch.randn(N, N, device=device)       # allocated directly in GPU memory
b = torch.randn(N, N, device=device)

c = a @ b                                  # warm-up: first call loads libraries and kernels
if device == "cuda":
    torch.cuda.synchronize()               # GPU calls are asynchronous; wait before timing

t0 = time.perf_counter()
for _ in range(10):
    c = a @ b                              # on CUDA this calls a cuBLAS kernel
if device == "cuda":
    torch.cuda.synchronize()
dt = (time.perf_counter() - t0) / 10
print(f"{N}x{N} matmul: {dt * 1000:.1f} ms, about {2 * N**3 / dt / 1e12:.2f} TFLOP/s")

# Mixed precision: lets tensor cores work in half precision where it is safe
if device == "cuda":
    with torch.autocast("cuda", dtype=torch.float16):
        d = a @ b
    print("autocast result dtype:", d.dtype)
