"""Vectors, matrices, eigenvectors, SVD and PCA with NumPy."""
import numpy as np


def dot_by_hand(a, b) -> float:
    return sum(x * y for x, y in zip(a, b))


def cosine_similarity(a, b) -> float:
    a, b = np.asarray(a, float), np.asarray(b, float)
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))


def matmul_by_hand(A, B):
    """Row i of A dotted with column j of B gives entry (i, j)."""
    n, k = len(A), len(A[0])
    assert k == len(B), "inner sizes must match"
    m = len(B[0])
    return [[sum(A[i][t] * B[t][j] for t in range(k)) for j in range(m)] for i in range(n)]


def pca(X, k: int):
    """Centre the data, take the SVD, keep the top-k directions."""
    Xc = X - X.mean(axis=0)
    U, S, Vt = np.linalg.svd(Xc, full_matrices=False)
    components = Vt[:k]                    # each row is a direction in feature space
    explained = (S ** 2) / (S ** 2).sum()  # share of variance per direction
    return Xc @ components.T, components, explained[:k]


if __name__ == "__main__":
    a, b = np.array([1.0, 2.0, 3.0]), np.array([4.0, 5.0, 6.0])
    print("dot:", dot_by_hand(a, b), a @ b, " cosine:", round(cosine_similarity(a, b), 4))

    A = np.array([[1.0, 2.0], [3.0, 4.0]])
    B = np.array([[5.0, 6.0], [7.0, 8.0]])
    print("A @ B =\n", A @ B, "\nby hand:", matmul_by_hand(A.tolist(), B.tolist()))
    print("AB == BA?", np.allclose(A @ B, B @ A))
    print("A transpose:\n", A.T)
    Ainv = np.linalg.inv(A)
    print("A @ inv(A) =\n", np.round(A @ Ainv, 10))
    print("solve Ax = [5, 6]:", np.linalg.solve(A, [5.0, 6.0]))

    M = np.array([[2.0, 1.0], [1.0, 2.0]])
    vals, vecs = np.linalg.eigh(M)        # eigh: for symmetric matrices, real results
    print("eigenvalues:", vals, "\neigenvectors (columns):\n", vecs)
    v = vecs[:, 0]
    print("M v == lambda v ?", np.allclose(M @ v, vals[0] * v))

    rng = np.random.default_rng(0)
    t = rng.normal(size=200)
    X = np.column_stack([t, 2 * t + 0.1 * rng.normal(size=200), rng.normal(scale=0.05, size=200)])
    Z, comps, expl = pca(X, 2)
    print("PCA explained variance (top 2):", np.round(expl, 4))
