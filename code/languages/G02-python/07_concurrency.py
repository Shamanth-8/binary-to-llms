"""07_concurrency.py : threads vs processes vs asyncio, for CPU work and for waiting work."""
import asyncio
import sys
import time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor


def cpu_task(n: int) -> int:
    """Pure Python number crunching: holds the GIL the whole time."""
    total = 0
    for i in range(n):
        total += i * i % 7
    return total


def io_task(seconds: float) -> float:
    """Pretend to wait for a network or disk. sleep() releases the GIL."""
    time.sleep(seconds)
    return seconds


async def io_task_async(seconds: float) -> float:
    await asyncio.sleep(seconds)    # gives control back to the event loop while waiting
    return seconds


def timed(label, fn):
    start = time.perf_counter()
    fn()
    print(f"  {label:<28} {time.perf_counter() - start:6.2f} s")


def main() -> None:
    gil = getattr(sys, "_is_gil_enabled", lambda: True)()
    print(f"Python {sys.version.split()[0]}, GIL enabled: {gil}")
    jobs, n = 4, 3_000_000

    print("CPU-bound (4 jobs):")
    timed("plain loop", lambda: [cpu_task(n) for _ in range(jobs)])
    with ThreadPoolExecutor(jobs) as ex:
        timed("4 threads", lambda: list(ex.map(cpu_task, [n] * jobs)))
    with ProcessPoolExecutor(jobs) as ex:
        timed("4 processes", lambda: list(ex.map(cpu_task, [n] * jobs)))

    print("I/O-bound (20 waits of 0.2 s):")
    waits = [0.2] * 20
    timed("plain loop", lambda: [io_task(w) for w in waits])
    with ThreadPoolExecutor(20) as ex:
        timed("20 threads", lambda: list(ex.map(io_task, waits)))

    async def run_all():
        return await asyncio.gather(*(io_task_async(w) for w in waits))
    timed("asyncio.gather", lambda: asyncio.run(run_all()))


if __name__ == "__main__":      # required for multiprocessing on macOS and Windows
    main()
