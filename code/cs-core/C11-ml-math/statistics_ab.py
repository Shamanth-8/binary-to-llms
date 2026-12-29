"""Sampling, the central limit theorem, confidence intervals and an A/B test.
Uses only NumPy and math (no SciPy), so the formulas stay visible."""
import math
import numpy as np


def normal_cdf(z: float) -> float:
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))


def mean_ci(sample, z: float = 1.96):
    """Approximate 95% confidence interval for the mean (large samples)."""
    s = np.asarray(sample, float)
    se = s.std(ddof=1) / math.sqrt(len(s))
    return s.mean() - z * se, s.mean() + z * se


def two_proportion_z_test(conv_a: int, n_a: int, conv_b: int, n_b: int):
    """H0: both versions convert at the same rate. Returns (lift, z, two-sided p-value)."""
    pa, pb = conv_a / n_a, conv_b / n_b
    pooled = (conv_a + conv_b) / (n_a + n_b)
    se = math.sqrt(pooled * (1 - pooled) * (1 / n_a + 1 / n_b))
    z = (pb - pa) / se
    p_value = 2 * (1 - normal_cdf(abs(z)))
    return pb - pa, z, p_value


def ci_coverage(trials: int = 2000, n: int = 50, seed: int = 0) -> float:
    """How often does the 95% interval contain the true mean? Should be close to 0.95."""
    rng = np.random.default_rng(seed)
    hits = 0
    for _ in range(trials):
        lo, hi = mean_ci(rng.exponential(scale=2.0, size=n))   # true mean is 2.0
        hits += lo <= 2.0 <= hi
    return hits / trials


if __name__ == "__main__":
    rng = np.random.default_rng(42)
    skewed = rng.exponential(scale=2.0, size=(10_000, 40))
    means = skewed.mean(axis=1)
    print("CLT: mean of sample means", round(means.mean(), 3), " sd", round(means.std(), 3),
          " theory sd", round(2.0 / math.sqrt(40), 3))
    print("95% CI from one sample:", np.round(mean_ci(skewed[0]), 3))
    print("coverage of 95% CIs:", ci_coverage())
    lift, z, p = two_proportion_z_test(200, 5000, 250, 5000)
    print(f"A/B: lift={lift:.4f} z={z:.3f} p={p:.4f} ->", "significant at 0.05" if p < 0.05 else "not significant")
