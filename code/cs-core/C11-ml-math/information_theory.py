"""Entropy, cross-entropy and KL divergence, and why they are loss functions."""
import numpy as np


def entropy(p, base: float = 2.0) -> float:
    p = np.asarray(p, float)
    p = p[p > 0]                                    # 0 log 0 is taken as 0
    return float(-np.sum(p * np.log(p)) / np.log(base))


def cross_entropy(p, q, base: float = 2.0) -> float:
    p, q = np.asarray(p, float), np.asarray(q, float)
    mask = p > 0
    return float(-np.sum(p[mask] * np.log(q[mask])) / np.log(base))


def kl_divergence(p, q, base: float = 2.0) -> float:
    return cross_entropy(p, q, base) - entropy(p, base)


def softmax(z):
    z = np.asarray(z, float)
    e = np.exp(z - z.max())                         # subtract max for numerical safety
    return e / e.sum()


def softmax_ce_loss_and_grad(logits, true_class: int):
    """Loss in nats and its gradient with respect to the logits: softmax(z) - one_hot."""
    p = softmax(logits)
    loss = -np.log(p[true_class])
    grad = p.copy(); grad[true_class] -= 1.0
    return float(loss), grad


if __name__ == "__main__":
    print("fair coin entropy:", entropy([0.5, 0.5]), "bits")
    print("biased coin (0.9/0.1):", round(entropy([0.9, 0.1]), 4), "bits")
    print("fair 8-sided die:", entropy([1 / 8] * 8), "bits")
    p, q = [0.7, 0.2, 0.1], [0.5, 0.3, 0.2]
    print("H(p)", round(entropy(p), 4), " H(p,q)", round(cross_entropy(p, q), 4),
          " KL(p||q)", round(kl_divergence(p, q), 4), " KL(q||p)", round(kl_divergence(q, p), 4))
    loss, g = softmax_ce_loss_and_grad([2.0, 1.0, 0.1], true_class=0)
    print("softmax CE loss:", round(loss, 4), " grad:", np.round(g, 4))
