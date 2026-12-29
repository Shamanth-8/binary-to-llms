"""08_performance.py : profile first, then speed up (built-ins, NumPy vectorisation)."""
import cProfile
import pstats
import io
import time

try:
    import numpy as np
except ImportError:            # NumPy is optional: pip install numpy
    np = None


def distance_loop(xs, ys):
    total = 0.0
    for x, y in zip(xs, ys):
        total += (x - y) ** 2
    return total ** 0.5


def build_text(data):
    text = ""
    for d in data:             # string += in a loop: builds many temporary strings
        text += str(d) + ","
    return text


def dedupe(data):
    unique = []
    for d in data:             # "in" on a list scans it, so this is O(n * unique)
        if d not in unique:
            unique.append(d)
    return unique


def slow_report(n):
    data = [i % 997 for i in range(n)]
    return len(build_text(data)), len(dedupe(data))


def fast_report(n):
    data = [i % 997 for i in range(n)]
    text = ",".join(map(str, data)) + ","
    unique = set(data)         # set membership is O(1) on average
    return len(text), len(unique)


def bench(label, fn, *args):
    start = time.perf_counter()
    result = fn(*args)
    print(f"  {label:<24} {(time.perf_counter() - start) * 1000:8.1f} ms  -> {result if not isinstance(result, float) else round(result, 3)}")
    return result


if __name__ == "__main__":
    print("1. Profile with cProfile to find where time goes:")
    pr = cProfile.Profile()
    pr.enable()
    slow_report(200_000)
    pr.disable()
    out = io.StringIO()
    pstats.Stats(pr, stream=out).sort_stats("cumulative").print_stats(5)
    print("\n".join(line for line in out.getvalue().splitlines() if line.strip()))

    print("\n2. Fix the hot spots with better built-ins:")
    assert bench("slow_report", slow_report, 200_000) == bench("fast_report", fast_report, 200_000)

    print("\n3. Vectorise numeric loops with NumPy:")
    n = 1_000_000
    xs = [i * 0.001 for i in range(n)]
    ys = [i * 0.002 for i in range(n)]
    a = bench("pure Python loop", distance_loop, xs, ys)
    if np is not None:
        ax, ay = np.array(xs), np.array(ys)
        b = bench("NumPy vectorised", lambda: float(np.sqrt(np.sum((ax - ay) ** 2))))
        print("  same answer:", abs(a - b) < 1e-6 * a)
    else:
        print("  NumPy not installed, skipping")
