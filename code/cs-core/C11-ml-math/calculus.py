"""Derivatives, partial derivatives, the chain rule and gradient descent from scratch."""
import numpy as np


def numerical_derivative(f, x: float, h: float = 1e-5) -> float:
    return (f(x + h) - f(x - h)) / (2 * h)          # central difference


def numerical_gradient(f, x, h: float = 1e-5):
    x = np.asarray(x, float)
    g = np.zeros_like(x)
    for i in range(x.size):
        e = np.zeros_like(x); e[i] = h
        g[i] = (f(x + e) - f(x - e)) / (2 * h)      # one partial derivative at a time
    return g


def bowl(p):            # f(x, y) = (x - 3)^2 + 2 (y + 1)^2, minimum at (3, -1)
    x, y = p
    return (x - 3) ** 2 + 2 * (y + 1) ** 2


def bowl_grad(p):
    x, y = p
    return np.array([2 * (x - 3), 4 * (y + 1)])


def gradient_descent(grad, start, lr: float = 0.1, steps: int = 100):
    p = np.asarray(start, float)
    path = [p.copy()]
    for _ in range(steps):
        p = p - lr * grad(p)
        path.append(p.copy())
    return p, path


def fit_line_gd(x, y, lr: float = 0.05, epochs: int = 2000):
    """Linear regression y = w x + b by gradient descent on mean squared error."""
    w, b = 0.0, 0.0
    n = len(x)
    for _ in range(epochs):
        err = (w * x + b) - y
        dw = (2 / n) * np.sum(err * x)
        db = (2 / n) * np.sum(err)
        w, b = w - lr * dw, b - lr * db
    return w, b


if __name__ == "__main__":
    f = lambda x: x ** 3
    print("d/dx x^3 at 2: numeric", round(numerical_derivative(f, 2.0), 6), "exact", 3 * 2 ** 2)

    # chain rule: h(x) = sin(x^2)  ->  h'(x) = cos(x^2) * 2x
    h = lambda x: np.sin(x ** 2)
    x0 = 1.3
    print("chain rule:", round(numerical_derivative(h, x0), 6), round(np.cos(x0 ** 2) * 2 * x0, 6))

    print("gradient at (0,0): numeric", numerical_gradient(bowl, [0, 0]), "exact", bowl_grad([0, 0]))
    p, path = gradient_descent(bowl_grad, [0.0, 0.0], lr=0.1, steps=100)
    print("gradient descent ends at", np.round(p, 4), "after", len(path) - 1, "steps")
    _, bad = gradient_descent(bowl_grad, [0.0, 0.0], lr=0.6, steps=10)
    print("learning rate 0.6 is too big for y: after 10 steps", np.round(bad[-1], 1))

    rng = np.random.default_rng(1)
    x = rng.uniform(0, 5, 100)
    y = 2.5 * x + 1.0 + rng.normal(0, 0.3, 100)
    print("fitted w, b:", np.round(fit_line_gd(x, y), 3))
