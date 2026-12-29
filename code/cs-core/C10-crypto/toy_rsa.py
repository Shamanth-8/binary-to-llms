"""TEACHING ONLY. Textbook RSA with tiny numbers. Real RSA uses 2048+ bit keys
AND padding (OAEP for encryption, PSS for signatures). Never use this."""
from math import gcd


def make_keys(p: int, q: int, e: int):
    n = p * q
    phi = (p - 1) * (q - 1)
    assert gcd(e, phi) == 1, "e must share no factor with phi"
    d = pow(e, -1, phi)          # modular inverse (Python 3.8+)
    return (n, e), (n, d)


def encrypt(public, m: int) -> int:
    n, e = public
    return pow(m, e, n)


def decrypt(private, c: int) -> int:
    n, d = private
    return pow(c, d, n)


def sign(private, h: int) -> int:
    n, d = private
    return pow(h, d, n)


def verify(public, h: int, s: int) -> bool:
    n, e = public
    return pow(s, e, n) == h


def crack_by_factoring(public):
    """Why the primes must be huge: tiny n factors instantly."""
    n, e = public
    for p in range(2, int(n ** 0.5) + 1):
        if n % p == 0:
            return make_keys(p, n // p, e)[1]


if __name__ == "__main__":
    pub, priv = make_keys(61, 53, 17)
    print("public (n, e):", pub, " private (n, d):", priv)
    c = encrypt(pub, 65)
    print("encrypt 65 ->", c, "-> decrypt ->", decrypt(priv, c))
    s = sign(priv, 123)
    print("signature of 123:", s, "valid:", verify(pub, 123, s), "forged 124:", verify(pub, 124, s))
    print("attacker factors n and recovers:", crack_by_factoring(pub))
