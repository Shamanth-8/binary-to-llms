"""06_triton_add.py: a GPU kernel in Triton, the Python DSL used by PyTorch 2.

Needs Linux, an NVIDIA (or supported AMD) GPU, and:  pip install torch triton
(On Google Colab with a GPU runtime, both are usually already installed.)
Triton thinks in BLOCKS of elements, not single threads: one "program"
handles BLOCK_SIZE elements with vector operations, and the compiler decides
how to spread them over threads, warps and shared memory.
"""
import torch
import triton
import triton.language as tl


@triton.jit
def add_kernel(x_ptr, y_ptr, out_ptr, n, BLOCK_SIZE: tl.constexpr):
    pid = tl.program_id(axis=0)                        # which block am I?
    offsets = pid * BLOCK_SIZE + tl.arange(0, BLOCK_SIZE)
    mask = offsets < n                                 # same job as "if (i < n)"
    x = tl.load(x_ptr + offsets, mask=mask)
    y = tl.load(y_ptr + offsets, mask=mask)
    tl.store(out_ptr + offsets, x + y, mask=mask)


def add(x: torch.Tensor, y: torch.Tensor) -> torch.Tensor:
    out = torch.empty_like(x)
    n = out.numel()
    grid = (triton.cdiv(n, 1024),)                     # number of programs to launch
    add_kernel[grid](x, y, out, n, BLOCK_SIZE=1024)
    return out


if __name__ == "__main__":
    x = torch.rand(98_432, device="cuda")
    y = torch.rand(98_432, device="cuda")
    print("max difference vs torch:", (add(x, y) - (x + y)).abs().max().item())
