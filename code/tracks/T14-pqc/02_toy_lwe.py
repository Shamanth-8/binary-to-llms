"""Track T14, step 2: learning with errors (LWE), the idea inside ML-KEM.

A tiny Regev-style scheme that encrypts one bit at a time.
The parameters are far too small to be safe. Never use this for real data.

Run: python3 02_toy_lwe.py
"""
import random

Q, N, M = 3329, 16, 40     # modulus (the same q as ML-KEM), secret size, samples
rng = random.Random(7)


def small():
    """A small 'error' value: -2..2. Real schemes use a centred binomial."""
    return rng.choice([-2, -1, 0, 1, 2])


def keygen(noise=True):
    s = [rng.randrange(Q) for _ in range(N)]                       # secret
    A = [[rng.randrange(Q) for _ in range(N)] for _ in range(M)]   # public random matrix
    e = [small() if noise else 0 for _ in range(M)]                # the errors
    b = [(sum(a * x for a, x in zip(row, s)) + err) % Q for row, err in zip(A, e)]
    return s, (A, b)


def encrypt(pub, bit):
    A, b = pub
    pick = [i for i in range(M) if rng.random() < 0.5]             # random subset of rows
    u = [sum(A[i][j] for i in pick) % Q for j in range(N)]
    v = (sum(b[i] for i in pick) + bit * (Q // 2)) % Q
    return u, v


def decrypt(s, ct):
    u, v = ct
    d = (v - sum(x * y for x, y in zip(u, s))) % Q   # = bit*Q/2 + (sum of small errors)
    return 1 if Q // 4 < d < 3 * Q // 4 else 0       # close to Q/2 means 1


def solve_mod_q(A, b):
    """Gaussian elimination mod Q. Works only when there is NO noise."""
    rows = [r[:] + [bb] for r, bb in zip(A, b)]
    for col in range(N):
        piv = next(i for i in range(col, len(rows)) if rows[i][col] % Q)
        rows[col], rows[piv] = rows[piv], rows[col]
        inv = pow(rows[col][col], -1, Q)
        rows[col] = [x * inv % Q for x in rows[col]]
        for i in range(len(rows)):
            if i != col and rows[i][col]:
                f = rows[i][col]
                rows[i] = [(x - f * y) % Q for x, y in zip(rows[i], rows[col])]
    return [rows[i][N] for i in range(N)]


if __name__ == "__main__":
    s, pub = keygen()
    message = [1, 0, 1, 1, 0, 0, 1, 0]
    got = [decrypt(s, encrypt(pub, bit)) for bit in message]
    print("message  :", message)
    print("decrypted:", got, "OK" if got == message else "MISMATCH")

    # Without noise, plain school algebra recovers the secret.
    s0, (A0, b0) = keygen(noise=False)
    print("No noise: secret recovered by linear algebra?", solve_mod_q(A0, b0) == s0)

    # With noise, the same algebra gives garbage.
    print("With noise: same attack recovers it?        ", solve_mod_q(*pub) == s)

    # Too much noise also breaks decryption for the honest user.
    trials, wrong = 300, 0
    for _ in range(trials):
        A, b = pub
        noisy_b = [(x + rng.randrange(-200, 201)) % Q for x in b]
        wrong += decrypt(s, encrypt((A, noisy_b), 1)) != 1
    print(f"Huge noise: {wrong} of {trials} decryptions wrong. Noise must be small but not zero.")
