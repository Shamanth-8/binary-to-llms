"""Random variables, distributions, Bayes' theorem, expectation, variance and MLE."""
import math
import numpy as np


def binomial_pmf(k: int, n: int, p: float) -> float:
    return math.comb(n, k) * p ** k * (1 - p) ** (n - k)


def normal_pdf(x, mu: float = 0.0, sigma: float = 1.0):
    return np.exp(-((x - mu) ** 2) / (2 * sigma ** 2)) / (sigma * math.sqrt(2 * math.pi))


def bayes_posterior(prior: float, sensitivity: float, false_positive_rate: float) -> float:
    """P(disease | positive test)."""
    p_pos = sensitivity * prior + false_positive_rate * (1 - prior)
    return sensitivity * prior / p_pos


def expectation(values, probs) -> float:
    return float(np.dot(values, probs))


def variance(values, probs) -> float:
    mu = expectation(values, probs)
    return float(np.dot((np.asarray(values) - mu) ** 2, probs))


def mle_bernoulli(samples) -> float:
    return float(np.mean(samples))                  # fraction of heads


def mle_normal(samples):
    s = np.asarray(samples, float)
    return float(s.mean()), float(s.std())          # std with 1/n, the MLE


if __name__ == "__main__":
    rng = np.random.default_rng(0)
    coin = rng.random(10_000) < 0.3                 # Bernoulli(0.3)
    print("Bernoulli(0.3) sample mean:", coin.mean())
    print("P(exactly 3 heads in 10 fair flips):", round(binomial_pmf(3, 10, 0.5), 4))
    print("binomial pmf sums to:", round(sum(binomial_pmf(k, 10, 0.5) for k in range(11)), 6))
    print("normal pdf at 0:", round(float(normal_pdf(0.0)), 4))
    z = rng.normal(size=100_000)
    print("share within 1 sigma:", round(np.mean(np.abs(z) < 1), 3),
          " within 2 sigma:", round(np.mean(np.abs(z) < 2), 3))

    post = bayes_posterior(prior=0.01, sensitivity=0.99, false_positive_rate=0.05)
    print("P(disease | positive):", round(post, 4))

    die, probs = np.arange(1, 7), np.full(6, 1 / 6)
    print("fair die: E =", expectation(die, probs), " Var =", round(variance(die, probs), 4))

    print("MLE coin:", mle_bernoulli(coin[:500]))
    print("MLE normal (mu, sigma):", np.round(mle_normal(rng.normal(170, 8, 5000)), 2))
