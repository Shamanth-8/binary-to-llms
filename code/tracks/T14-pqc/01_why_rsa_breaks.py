"""Track T14, step 1: why RSA falls to a quantum computer.

Builds a toy RSA key, then breaks it the way Shor's algorithm does:
find the "period" r of a^x mod N, then use gcd to split N.
A real quantum computer finds r fast for huge N. Here we find it by
brute force, which only works because N is tiny.

Run: python3 01_why_rsa_breaks.py
"""
from math import gcd
import random


def toy_rsa(p=61, q=53, e=17):
    n, phi = p * q, (p - 1) * (q - 1)
    d = pow(e, -1, phi)          # private exponent
    return n, e, d


def find_period(a, n):
    """Smallest r > 0 with a^r = 1 (mod n). This is the step a quantum
    computer speeds up with the quantum Fourier transform."""
    x, r = a % n, 1
    while x != 1:
        x = (x * a) % n
        r += 1
    return r


def shor_classical(n, seed=1):
    """Shor's recipe, with the quantum step replaced by brute force."""
    rng = random.Random(seed)
    for _ in range(50):
        a = rng.randrange(2, n - 1)
        g = gcd(a, n)
        if g > 1:                      # lucky guess shares a factor
            return g, n // g, a, None
        r = find_period(a, n)
        if r % 2:                      # need an even period
            continue
        y = pow(a, r // 2, n)
        if y == n - 1:                 # a^(r/2) = -1 gives nothing
            continue
        p = gcd(y - 1, n)
        if 1 < p < n:
            return p, n // p, a, r
    raise RuntimeError("no factor found")


if __name__ == "__main__":
    n, e, d = toy_rsa()
    msg = 42
    c = pow(msg, e, n)
    print(f"Toy RSA: n = {n}, public e = {e}, private d = {d}")
    print(f"Encrypt {msg} -> {c}, decrypt -> {pow(c, d, n)}")

    for target in (15, 21, n):
        p, q, a, r = shor_classical(target)
        how = f"period of {a}^x mod {target} is {r}" if r else f"guess {a} shared a factor"
        print(f"Split {target} = {p} x {q}  ({how})")

    # With the factors, anyone can rebuild the private key.
    p, q, *_ = shor_classical(n)
    d_stolen = pow(e, -1, (p - 1) * (q - 1))
    print(f"Attacker rebuilds d = {d_stolen} and reads the message: {pow(c, d_stolen, n)}")
