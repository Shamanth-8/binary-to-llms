# Track 12 code: GPU programming and CUDA

Code for [Track 12: GPU programming and CUDA](../../../content/books/tracks/T12-gpu-programming-and-cuda.md).

> **Important: the CUDA files were NOT run.** There is no NVIDIA GPU or CUDA toolkit where this manual was written. Every `.cu` file has a CPU reference in `ref_check.py` that replays the kernel's exact index arithmetic with NumPy and was run to check the maths. Please run the `.cu` files yourself on Colab or Kaggle (below) and compare with the expected output listed here.

| File | What it shows | Expected output on a GPU |
|---|---|---|
| `01_vector_add.cu` | Kernel, threads, blocks, grid, `cudaMalloc`, `cudaMemcpy` | `blocks=4096 threads=256  c[10]=7.0  errors=0` |
| `02_matmul_tiled.cu` | Naive vs tiled matrix multiply with shared memory, event timing | tiled faster than naive; max error around 1e-4 or smaller |
| `03_reduction.cu` | Tree reduction in shared memory plus `atomicAdd` | `blocks=32768  sum=16777216  expected=16777216` |
| `04_streams.cu` | Pinned memory, async copies, 4 streams | `streams=4  h[0]=4.0  wrong=0` |
| `05_numba_cuda.py` | Vector add and tiled matmul written in Python with Numba | `vector add ok: True`, small max error |
| `06_triton_add.py` | Vector add in Triton | max difference 0.0 |
| `07_pytorch_cuda.py` | PyTorch on the GPU, correct timing with `synchronize`, autocast | device name and a TFLOP/s figure |
| `ref_check.py` | CPU NumPy replays of files 01 to 04 | see "What was tested" |

## Try it free on a real GPU

**Google Colab:** open a new notebook, choose **Runtime > Change runtime type > T4 GPU** (or any GPU offered), then in a cell:

```bash
!nvidia-smi                       # shows the GPU and driver
!nvcc --version                   # the CUDA compiler is usually preinstalled
```

Upload the `.cu` files with the folder icon on the left (or write one with `%%writefile 01_vector_add.cu` at the top of a cell), then:

```bash
!nvcc -O2 01_vector_add.cu -o vector_add && ./vector_add
!nvcc -O2 02_matmul_tiled.cu -o matmul && ./matmul
!nvcc -O2 03_reduction.cu -o reduction && ./reduction
!nvcc -O2 04_streams.cu -o streams && ./streams
!python 05_numba_cuda.py
!python 06_triton_add.py
!python 07_pytorch_cuda.py
```

If `nvcc` complains about the GPU architecture, add a flag for your card, for example `-arch=sm_75` for a T4.

**Kaggle notebooks:** create a notebook, open **Settings > Accelerator** and pick a GPU (Kaggle asks for phone verification once). The same `!nvcc` commands work.

Both services give limited free GPU time and can change their offer, so save your work often.

## Run the checks without a GPU

```bash
python3 ref_check.py                              # needs numpy only
pip install numba numpy                           # in a virtual environment
NUMBA_ENABLE_CUDASIM=1 python 05_numba_cuda.py    # Numba's built-in CUDA simulator
```

## What was tested here

- `ref_check.py` ran with NumPy 2.5: the vector-add replay matched NumPy exactly; the tiled matmul replay matched `A @ B` for N = 16, 37 and 100 (37 and 100 test the edge tiles) with errors below 1e-13; the reduction replay gave exactly 16,777,216 for 2^24 ones and matched NumPy for n = 1000 and 777; the streams replay gave 4.0 everywhere.
- `05_numba_cuda.py` ran under Numba 0.68's CUDA simulator (`NUMBA_ENABLE_CUDASIM=1`): vector add correct, tiled matmul max error about 4e-6 (float32 rounding). This checks the shared memory and `syncthreads` logic, but not GPU speed.
- `06_triton_add.py` and `07_pytorch_cuda.py` were only syntax-checked: Triton needs a GPU, and PyTorch could not be downloaded in this environment. `07` falls back to the CPU, so it will run on any machine with PyTorch.
- The `.cu` files were **not compiled or run**: no `nvcc` and no GPU here.
