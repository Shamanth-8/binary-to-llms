# Track T12: GPU programming and CUDA

**For:** AI/ML students who want to know why their model trains on a GPU and how to make it faster, and anyone curious about ML performance, inference or HPC roles · **Before this:** [Lesson 2: Logic gates and the CPU](../main-path/02-logic-gates-and-the-cpu.md), [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md), [Lesson 6: C++ from scratch](../main-path/06-cpp-from-scratch.md), [Lesson 15: Deep learning](../main-path/15-deep-learning.md) · **Time:** about 55 minutes to read, 8 to 10 weeks for the roadmap

## What you'll be able to build

- A CUDA C vector add: your first kernel, launched on a million threads
- A matrix multiply that uses fast shared memory in tiles, timed against a naive version
- A parallel sum (reduction) and a program that overlaps copies and compute with streams
- The same ideas in Python with Numba and Triton, and a correct way to time PyTorch on a GPU

All code is in [code/tracks/T12-cuda/](../../../code/tracks/T12-cuda/README.md). **There is no GPU where this manual was written**, so the `.cu` files were not run here. Each has a CPU reference that was run to check the maths. Section 14 shows how to run them free on Google Colab or Kaggle.

---

## 1. How this field got here

| Year | Milestone | Why it matters |
|---|---|---|
| 1990s | **Fixed-function graphics pipelines** | Chips that only drew triangles: transform, light, colour pixels, with steps wired into the hardware. NVIDIA called its 1999 GeForce 256 the first "GPU" |
| 2001 | **Programmable shaders** (GeForce 3, DirectX 8) | Small programs could now run for every vertex and every pixel. The GPU became a programmable parallel computer |
| early 2000s | **GPGPU** ("general-purpose GPU") | Researchers disguised maths as graphics: data stored as textures, computation written as pixel shaders. Painful but fast. Stanford's BrookGPU project (2004) was a key step |
| 2006 to 2007 | **CUDA** | NVIDIA's G80 chip plus a C-like language for computing, no graphics knowledge needed. The toolkit shipped publicly in 2007 |
| 2009 | **OpenCL** | An open standard from the Khronos group (started by Apple) that runs on GPUs from many vendors |
| 2012 | **AlexNet** | Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton trained a CNN on two gaming GPUs and won ImageNet by a wide margin ([Lesson 15](../main-path/15-deep-learning.md)). Deep learning and GPUs became inseparable |
| 2014 | **cuDNN** | NVIDIA's library of tuned deep learning kernels (convolutions and more). Frameworks call it instead of writing their own |
| 2017 | **Tensor cores** (Volta V100) | Special units that do small matrix multiplies in low precision in one step. Huge speed-ups for neural networks |
| 2020s | **The AI boom** | Large language models are trained on thousands of GPUs at once. GPU memory, interconnects and kernels become the bottleneck that whole teams work on |

## 2. How AI is changing it

- **AI made GPUs the most wanted chips in computing.** Every big model is trained and served on GPUs or similar accelerators, so people who can make kernels faster are in demand.
- **Compilers write more kernels for you.** `torch.compile` (PyTorch 2.0) turns your model into fused GPU kernels automatically, often written in Triton (section 12).
- **AI assistants can draft CUDA**, and are useful for boilerplate and explanations. But GPU bugs are subtle: a missing `__syncthreads()` gives wrong answers only sometimes. Always check against a CPU reference, as this track does, and profile before trusting any speed claim.
- **Attention got its own kernels.** FlashAttention (section 13) shows that careful thinking about memory can beat raw compute power.

## 3. CPU vs GPU: two different bets

A CPU core is built to run **one thread as fast as possible**: big caches, branch prediction, out-of-order execution ([Lesson 2](../main-path/02-logic-gates-and-the-cpu.md)). A typical laptop has 8 to 16 such cores.

A GPU bets the other way: **thousands of simple cores** running the same instructions on different data. Each is slow alone, but together they finish huge, regular jobs (every pixel, every element of a matrix) far faster.

| | CPU | GPU |
|---|---|---|
| Cores | A few, complex | Thousands, simple |
| Good at | Branchy logic, low latency, one task at a time | The same operation on millions of values |
| Memory | Large caches, system RAM | Very high bandwidth memory (GDDR or HBM), smaller caches |
| Hides slow memory by | Caches and prediction | Switching to other threads while some wait |

**How an NVIDIA GPU is organised:**

- The chip has many **streaming multiprocessors (SMs)**. Each SM has its own cores, registers, schedulers and a small fast memory.
- Threads run in groups of **32 called warps**. All 32 threads in a warp execute the same instruction at the same time on their own data. NVIDIA calls this **SIMT** (single instruction, multiple threads).
- If threads in a warp take different sides of an `if`, the warp runs both sides one after the other with some threads switched off. This is **warp divergence**, and it wastes time.
- An SM keeps many warps ready. When one waits hundreds of cycles for memory, the scheduler instantly runs another. This is how GPUs hide memory latency: by having lots of other work, not by big caches.

## 4. The CUDA programming model

CUDA is C++ with a few additions. You write a **kernel**, a function that runs on the GPU, once per thread.

| Term | Meaning |
|---|---|
| **Host** | The CPU and its memory |
| **Device** | The GPU and its memory |
| **Kernel** | A function marked `__global__`, launched from the host, run by many GPU threads |
| **Thread** | One instance of the kernel |
| **Block** | A group of threads (up to 1024) that run on one SM and can share memory and synchronise |
| **Grid** | All the blocks of one launch |

Inside a kernel, built-in variables tell each thread who it is: `threadIdx.x` (position in its block), `blockIdx.x` (which block), `blockDim.x` (threads per block). The standard formula for a unique global index:

```
i = blockIdx.x * blockDim.x + threadIdx.x

block 0: threads 0..255   -> i = 0..255
block 1: threads 0..255   -> i = 256..511
block 2: threads 0..255   -> i = 512..767
```

Blocks and grids can also be 2D or 3D (`threadIdx.y`, `blockIdx.y`), which suits images and matrices. The launch syntax `kernel<<<blocks, threads>>>(args)` sets the shape.

**The usual program shape:** allocate GPU memory, copy inputs host to device, launch the kernel, copy results device to host, free memory. Kernel launches are **asynchronous**: the CPU carries on immediately, so you must synchronise before reading results or timing.

## 5. Build along: vector add

`01_vector_add.cu`, the heart of it:

```cuda
__global__ void vector_add(const float *a, const float *b, float *c, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;   // my element
    if (i < n)                                       // last block may stick out
        c[i] = a[i] + b[i];
}

// in main():
cudaMalloc(&d_a, bytes);  cudaMalloc(&d_b, bytes);  cudaMalloc(&d_c, bytes);
cudaMemcpy(d_a, h_a, bytes, cudaMemcpyHostToDevice);
cudaMemcpy(d_b, h_b, bytes, cudaMemcpyHostToDevice);

int threads = 256;                           // a multiple of the warp size, 32
int blocks = (n + threads - 1) / threads;    // round up: 1,048,576 / 256 = 4096
vector_add<<<blocks, threads>>>(d_a, d_b, d_c, n);
cudaMemcpy(h_c, d_c, bytes, cudaMemcpyDeviceToHost);   // also waits for the kernel
```

Notice there is **no loop** in the kernel. The loop has become the grid: a million threads, each doing one addition. The `if (i < n)` guard matters whenever `n` is not a multiple of 256. The full file also wraps every call in a `CHECK` macro, because CUDA errors are silent unless you ask.

Build with `nvcc -O2 01_vector_add.cu -o vector_add`. Expected output on a GPU: `blocks=4096 threads=256  c[10]=7.0  errors=0`.

**The CPU check** in `ref_check.py` replays the exact same indexing, one block at a time, with NumPy:

```python
tid = np.arange(threads)                      # all threads of one block
for block_idx in range(blocks):
    i = block_idx * threads + tid             # blockIdx.x * blockDim.x + threadIdx.x
    ok = i < n                                # if (i < n)
    c[i[ok]] = a[i[ok]] + b[i[ok]]
```

Result here: `blocks=4096, c[10]=7.0, matches numpy: True`.

## 6. The memory hierarchy

Speed on a GPU is mostly about memory. From fastest and smallest to slowest and largest:

| Memory | Who can see it | Speed and size |
|---|---|---|
| **Registers** | One thread | Fastest. Local variables live here |
| **Shared memory** | All threads in one block | On the SM, tens of KB per block, about as fast as L1 cache. You manage it yourself with `__shared__` |
| **L1 / L2 cache** | Automatic | Caches global memory |
| **Global memory** | Every thread and the host | Gigabytes, high bandwidth, but hundreds of cycles of latency. `cudaMalloc` gives you this |

**Coalescing** is the most important rule for global memory. When the 32 threads of a warp read 32 neighbouring `float`s, the hardware merges them into a few wide transactions. When they read scattered addresses, each needs its own transaction and bandwidth collapses. So `a[i]` with `i` following `threadIdx.x` is good; `a[i * 1000]` is bad.

**Arithmetic intensity** is how many calculations you do per byte loaded. Vector add does one addition per 12 bytes moved, so it is **memory-bound**: the cores sit waiting for data. Matrix multiply can reuse each value many times, so with care it becomes **compute-bound**, which is where GPUs shine.

## 7. Build along: tiled matrix multiply

A naive kernel gives each thread one output `C[row][col]` and loops over `k`, reading a whole row of A and column of B from global memory. With N = 1000 every value of A and B is read 1000 times from slow memory.

The fix: a block of 16 x 16 threads cooperates. They load a 16 x 16 **tile** of A and of B into shared memory once, then each thread does 16 multiply-adds from fast memory. Then they slide to the next tile. Global reads drop by a factor of 16.

```cuda
#define TILE 16
__global__ void matmul_tiled(const float *A, const float *B, float *C, int N) {
    __shared__ float As[TILE][TILE];
    __shared__ float Bs[TILE][TILE];
    int tx = threadIdx.x, ty = threadIdx.y;
    int row = blockIdx.y * TILE + ty;
    int col = blockIdx.x * TILE + tx;
    float sum = 0.0f;

    for (int t = 0; t < (N + TILE - 1) / TILE; t++) {
        int a_col = t * TILE + tx, b_row = t * TILE + ty;
        As[ty][tx] = (row < N && a_col < N) ? A[row * N + a_col] : 0.0f;
        Bs[ty][tx] = (b_row < N && col < N) ? B[b_row * N + col] : 0.0f;
        __syncthreads();                 // whole tile loaded before anyone uses it
        for (int k = 0; k < TILE; k++)
            sum += As[ty][k] * Bs[k][tx];
        __syncthreads();                 // everyone done before the tile is overwritten
    }
    if (row < N && col < N) C[row * N + col] = sum;
}
```

Launch with `dim3 threads(16, 16)` and a 2D grid. The two `__syncthreads()` calls are a **barrier**: no thread in the block passes until all arrive. Remove the first and some threads read tiles that are half loaded; remove the second and fast threads overwrite a tile others are still reading. Both bugs give wrong answers only sometimes, the worst kind.

The full file times both kernels with **CUDA events** (timers that run on the GPU) and checks five entries against a CPU loop. N = 1000 is deliberately not a multiple of 16, to test the edge tiles. Real libraries like cuBLAS go much further (bigger tiles, each thread computing several outputs, tensor cores), but this is the core idea.

**CPU check:** `ref_check.py` replays the two phases of every block (load tile with the same bounds rules, then multiply) and compares with `A @ B`. For N = 16, 37 and 100 the largest error was below 1e-13. The Numba version in section 12 also ran in Numba's CUDA simulator with a float32 error of about 4e-6.

## 8. Build along: reductions

Summing an array looks serial, but it can be done as a **tree**: 256 values become 128 pairwise sums, then 64, down to 1, in 8 steps instead of 255.

```cuda
__global__ void block_sum(const float *in, float *out, int n) {
    __shared__ float s[THREADS];
    int tid = threadIdx.x;
    int i = blockIdx.x * blockDim.x * 2 + tid;     // each thread adds two inputs first
    float v = 0.0f;
    if (i < n) v += in[i];
    if (i + blockDim.x < n) v += in[i + blockDim.x];
    s[tid] = v;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride) s[tid] += s[tid + stride];
        __syncthreads();
    }
    if (tid == 0) atomicAdd(out, s[0]);            // one safe add per block
}
```

Each block reduces its slice; then thread 0 adds the block's total to the answer with `atomicAdd`, an indivisible read-add-write. This is the same race-condition problem as threads on a CPU ([Track 11](T11-operating-systems-and-kernel-engineering.md)), solved the same way. Faster versions use **warp shuffle** instructions that pass values between threads of a warp through registers, skipping shared memory for the last 32 values.

**CPU check:** summing 2^24 ones gives exactly 16,777,216, and random inputs of length 1000 and 777 match NumPy.

## 9. Streams: overlapping work

A **stream** is a queue of GPU work that runs in order. Different streams can run at the same time, so while stream 1 computes chunk 1, stream 2 can copy chunk 2. `04_streams.cu` splits an array into 4 chunks:

```cuda
for (int k = 0; k < NSTREAMS; k++) {
    int off = k * chunk;
    cudaMemcpyAsync(d + off, h + off, cbytes, cudaMemcpyHostToDevice, s[k]);
    scale_add<<<(chunk + 255) / 256, 256, 0, s[k]>>>(d + off, chunk, 3.0f, 1.0f);
    cudaMemcpyAsync(h + off, d + off, cbytes, cudaMemcpyDeviceToHost, s[k]);
}
cudaDeviceSynchronize();
```

Async copies need **pinned** (page-locked) host memory from `cudaMallocHost`, so the GPU can copy by DMA without the OS moving the page ([Track 11](T11-operating-systems-and-kernel-engineering.md), section 7). PyTorch's `DataLoader(pin_memory=True)` uses the same trick.

## 10. Profiling: measure, don't guess

- **Nsight Systems** shows a timeline of the whole program: CPU work, copies, kernels and gaps. Use it first to find where time goes (often copies, or the GPU idling while the CPU prepares data).
- **Nsight Compute** studies one kernel in depth: memory throughput, achieved occupancy (how many warps are kept busy on each SM), coalescing, divergence.
- The quick start: `nsys profile ./matmul`, then open the report in the Nsight Systems viewer. `nvidia-smi` shows GPU use and memory live.

Typical lessons: copies between host and device are slow (keep data on the GPU), small kernels waste launch overhead (fuse them), and a memory-bound kernel is judged by bytes per second, not FLOPs.

## 11. How PyTorch uses CUDA

When you write `x = torch.randn(4096, 4096, device="cuda")`, PyTorch allocates GPU memory through its own **caching allocator** (it keeps freed blocks for reuse because `cudaMalloc` is slow). `a @ b` then calls a **cuBLAS** matrix multiply kernel; a convolution calls **cuDNN**; many other operations use PyTorch's own CUDA kernels. Every call is queued asynchronously, which is why timing needs `torch.cuda.synchronize()`:

```python
c = a @ b                         # warm-up
torch.cuda.synchronize()
t0 = time.perf_counter()
for _ in range(10):
    c = a @ b
torch.cuda.synchronize()          # wait for the GPU before stopping the clock
dt = (time.perf_counter() - t0) / 10
```

`torch.autocast("cuda", dtype=torch.float16)` runs suitable operations in half precision so tensor cores can work. `torch.compile(model)` fuses chains of small operations (say, add then ReLU then multiply) into one generated kernel, saving trips to global memory. `07_pytorch_cuda.py` falls back to the CPU if no GPU is present.

## 12. Python kernels: Triton and Numba

**Triton** (from OpenAI, released 2021) lets you write kernels in Python at the level of **blocks of data** instead of single threads. You say what one program does with a block of, say, 1024 elements; the compiler handles threads, warps, coalescing and shared memory. Many kernels generated by `torch.compile` are Triton.

```python
@triton.jit
def add_kernel(x_ptr, y_ptr, out_ptr, n, BLOCK_SIZE: tl.constexpr):
    pid = tl.program_id(axis=0)
    offsets = pid * BLOCK_SIZE + tl.arange(0, BLOCK_SIZE)
    mask = offsets < n                       # same job as "if (i < n)"
    x = tl.load(x_ptr + offsets, mask=mask)
    y = tl.load(y_ptr + offsets, mask=mask)
    tl.store(out_ptr + offsets, x + y, mask=mask)

# launch: add_kernel[(triton.cdiv(n, 1024),)](x, y, out, n, BLOCK_SIZE=1024)
```

**Numba** compiles Python functions to GPU code with `@cuda.jit`, keeping the CUDA thread model, so it is a gentle way to practise CUDA without C++:

```python
@cuda.jit
def vector_add(a, b, c):
    i = cuda.grid(1)          # = blockIdx.x * blockDim.x + threadIdx.x
    if i < c.size:
        c[i] = a[i] + b[i]

vector_add[blocks, threads](d_a, d_b, d_c)
```

`05_numba_cuda.py` also contains the tiled matmul using `cuda.shared.array` and `cuda.syncthreads()`. Numba can simulate CUDA on a CPU with `NUMBA_ENABLE_CUDASIM=1`; that is how it was tested here (correct results, no speed).

## 13. Beyond NVIDIA, and FlashAttention

| Platform | Vendor | Notes |
|---|---|---|
| **ROCm / HIP** | AMD | HIP is a C++ API almost identical to CUDA (`hipMalloc`, same `<<< >>>` launches); "hipify" tools convert CUDA code. PyTorch has a ROCm build |
| **Metal** | Apple | Apple's GPU API for M-series chips. PyTorch uses it through the `"mps"` device |
| **oneAPI / SYCL** | Intel (open standard) | Single-source C++ for CPUs, GPUs and other accelerators |
| **OpenCL, Vulkan compute** | Khronos | Portable across vendors, more verbose |

The concepts (kernels, thread groups, shared memory, coalescing) carry over almost unchanged.

**FlashAttention** (Tri Dao and colleagues, 2022) is a famous example of memory-aware kernel design. Standard attention in a transformer ([Lesson 16](../main-path/16-transformers-the-road-to-2022.md)) computes a score matrix of size sequence length by sequence length, writes it to global memory, reads it back for the softmax, writes again, reads again to multiply by V. For long sequences that matrix is huge, and the time goes on memory traffic, not maths.

FlashAttention never stores the full matrix. It loads **tiles** of Q, K and V into shared memory, computes a block of scores, and keeps a **running maximum and running sum** so the softmax can be corrected as new blocks arrive ("online softmax"). The answer is exactly the same attention, but memory grows linearly with sequence length instead of quadratically, and it runs much faster. It is the tiled matmul idea from section 7, applied with care to a whole layer.

## 14. Try it free on a real GPU

- **Google Colab:** new notebook, **Runtime > Change runtime type**, pick a GPU such as the T4. Check with `!nvidia-smi` and `!nvcc --version`. Write a file with `%%writefile 01_vector_add.cu` at the top of a cell, then run `!nvcc -O2 01_vector_add.cu -o vector_add && ./vector_add`. If nvcc complains about the architecture, add `-arch=sm_75` for a T4.
- **Kaggle notebooks:** **Settings > Accelerator > GPU** (phone verification is needed once). The same commands work.

Free GPU time is limited and the offers change, so save work often. The code README lists the expected output of every file.

## 15. Roadmap

| Weeks | Focus | Done when you can |
|---|---|---|
| 1 | C pointers and arrays, NumPy fluency | Explain row-major indexing `A[row * N + col]` |
| 2 to 3 | Kernels, indexing, memory copies, error checks | Write vector add and a 2D image kernel (grayscale) from memory |
| 4 to 5 | Shared memory, tiling, coalescing, reductions | Beat your naive matmul and explain why |
| 6 | Streams, events, Nsight Systems and Compute | Read a timeline and name the bottleneck |
| 7 to 8 | Triton; custom PyTorch operators | Write a fused Triton kernel that beats two separate PyTorch ops |
| 9 to 10 | Read FlashAttention and a cuBLAS-style matmul write-up | Implement softmax in Triton with the online trick |

## 16. Jobs and next steps

Role names to search for: **CUDA Engineer / GPU Software Engineer**, **ML Performance or Inference Optimisation Engineer**, **Deep Learning Compiler Engineer**, **HPC Engineer**, **AI Infrastructure Engineer**, **GPU Driver Engineer**. Bangalore hosts engineering centres of chip makers and AI companies that hire for these. Interviews ask about the memory hierarchy, coalescing, warp divergence, reductions and why a given kernel is memory-bound.

**Portfolio ideas:** a matmul that you take from naive to tiled to register-blocked, with a speed table at each step; a fused Triton kernel (say, layer norm) benchmarked against PyTorch; an inference speed-up write-up for a model you trained, with Nsight screenshots.

---

## Key terms

- **GPU**, **shader**, **GPGPU**, **CUDA**, **OpenCL**
- **Streaming multiprocessor (SM)**, **warp** (32 threads), **SIMT**, **warp divergence**
- **Kernel** (`__global__`), **host / device**, **thread / block / grid**, `threadIdx`, `blockIdx`, `blockDim`
- **Registers**, **shared memory**, **global memory**, **coalescing**, **arithmetic intensity**, **memory-bound / compute-bound**
- **Tiling**, `__syncthreads()` (**barrier**), **reduction**, **atomicAdd**, **warp shuffle**
- **Stream**, **pinned memory**, **CUDA events**, **Nsight Systems / Compute**, **occupancy**
- **cuBLAS**, **cuDNN**, **tensor cores**, **Triton**, **Numba**, **ROCm / HIP**, **FlashAttention**, **online softmax**

## Check yourself

1. Why does a warp of 32 threads slow down when half the threads take the `if` branch and half the `else`?
2. For a launch with 256 threads per block, which element does thread 10 of block 3 handle, and why does the kernel need `if (i < n)`?
3. In the tiled matmul, what goes wrong if you delete the first `__syncthreads()`? And the second?
4. Vector add on a GPU is called "memory-bound". What does that mean, and why is matrix multiply different?

## Try this next

1. **Grayscale an image.** Write a kernel with a 2D grid where each thread converts one RGB pixel to gray (`0.299 R + 0.587 G + 0.114 B`). Write the NumPy reference first and compare.
2. **Find the best block size.** Time `01_vector_add` and `02_matmul_tiled` with 64, 128, 256, 512 and 1024 threads per block (tile 8, 16, 32 for matmul) on Colab and plot the results.
3. **Softmax in Triton.** Write a row-wise softmax kernel (subtract the row maximum first for stability) and check it against `torch.softmax`.

## Go deeper (MTech / PhD level)

- **Programming Massively Parallel Processors**, David Kirk, Wen-mei Hwu and Izzat El Hajj: the standard textbook on CUDA, tiling, reductions and parallel patterns.
- **CUDA C++ Programming Guide** and **CUDA C++ Best Practices Guide**, NVIDIA: the official reference for the model, memory spaces and optimisation rules.
- **FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness**, Tri Dao and others (NeurIPS 2022): the IO-aware tiling argument in full, with proofs.
- **Triton: An Intermediate Language and Compiler for Tiled Neural Network Computations**, Philippe Tillet, H. T. Kung and David Cox (MAPL 2019): the ideas behind block-level GPU programming.
- **Roofline: An Insightful Visual Performance Model for Multicore Architectures**, Williams, Waterman and Patterson (Communications of the ACM, 2009): the model behind memory-bound vs compute-bound reasoning.

**Back to:** [README](../../reference/contents.md)
