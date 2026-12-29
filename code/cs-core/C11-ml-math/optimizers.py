"""Convexity, SGD, momentum and Adam, written out by hand."""
import numpy as np


def is_convex_1d(f, lo=-5.0, hi=5.0, n=200) -> bool:
    """Check f(midpoint) <= average of ends for many random pairs (a sampled test)."""
    rng = np.random.default_rng(0)
    a, b = rng.uniform(lo, hi, n), rng.uniform(lo, hi, n)
    return bool(np.all(f((a + b) / 2) <= (f(a) + f(b)) / 2 + 1e-12))


# A long, narrow valley: f(x, y) = 0.5 * (x^2 + 50 y^2). Plain GD zig-zags here.
def valley_grad(p):
    return np.array([p[0], 50.0 * p[1]])


def run(optimizer, steps: int = 200, start=(10.0, 1.0)):
    p = np.array(start, float)
    state = {}
    for t in range(1, steps + 1):
        p = optimizer(p, valley_grad(p), state, t)
    return p


def sgd(lr=0.035):
    return lambda p, g, s, t: p - lr * g


def momentum(lr=0.035, beta=0.9):
    def step(p, g, s, t):
        s["v"] = beta * s.get("v", 0.0) + g          # a running "velocity"
        return p - lr * s["v"]
    return step


def adam(lr=0.3, b1=0.9, b2=0.999, eps=1e-8):
    def step(p, g, s, t):
        s["m"] = b1 * s.get("m", 0.0) + (1 - b1) * g          # average gradient
        s["v"] = b2 * s.get("v", 0.0) + (1 - b2) * g * g      # average squared gradient
        m_hat = s["m"] / (1 - b1 ** t)                         # bias correction
        v_hat = s["v"] / (1 - b2 ** t)
        return p - lr * m_hat / (np.sqrt(v_hat) + eps)
    return step


def logistic_regression_sgd(X, y, lr=0.1, epochs=50, batch=32, seed=0):
    """Mini-batch SGD on the log loss (binary cross-entropy)."""
    rng = np.random.default_rng(seed)
    w, b = np.zeros(X.shape[1]), 0.0
    for _ in range(epochs):
        idx = rng.permutation(len(X))
        for start in range(0, len(X), batch):
            j = idx[start:start + batch]
            p = 1 / (1 + np.exp(-(X[j] @ w + b)))
            err = p - y[j]                                    # gradient of the loss w.r.t. the logit
            w -= lr * X[j].T @ err / len(j)
            b -= lr * err.mean()
    return w, b


if __name__ == "__main__":
    print("x^2 convex?", is_convex_1d(lambda x: x ** 2), "  sin(x) convex?", is_convex_1d(np.sin))
    for name, opt in [("SGD", sgd()), ("Momentum", momentum()), ("Adam", adam())]:
        p = run(opt, steps=100)
        print(f"{name:9s} after 100 steps: distance to minimum = {np.linalg.norm(p):.5f}")
    rng = np.random.default_rng(3)
    X = rng.normal(size=(1000, 2))
    y = (X @ np.array([2.0, -3.0]) + 0.5 > 0).astype(float)
    w, b = logistic_regression_sgd(X, y)
    acc = np.mean(((X @ w + b) > 0) == y)
    print("logistic regression accuracy:", acc, " weights:", np.round(w, 2))
