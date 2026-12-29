"""CS Core 1, section 6: modular arithmetic, GCD, fast power, toy RSA."""


def gcd(a, b):
    """Euclid's algorithm, about 2300 years old and still the best."""
    while b:
        a, b = b, a % b
    return a


def extended_gcd(a, b):
    """Return (g, x, y) with a*x + b*y == g == gcd(a, b)."""
    if b == 0:
        return a, 1, 0
    g, x, y = extended_gcd(b, a % b)
    return g, y, x - (a // b) * y


def mod_inverse(a, m):
    """x such that (a * x) % m == 1. Exists only when gcd(a, m) == 1."""
    g, x, _ = extended_gcd(a, m)
    if g != 1:
        raise ValueError(f"{a} has no inverse mod {m}")
    return x % m


def fast_pow(base, exp, mod):
    """Square-and-multiply: about log2(exp) steps instead of exp steps."""
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:                 # lowest bit is 1: multiply it in
            result = result * base % mod
        base = base * base % mod    # square for the next bit
        exp >>= 1
    return result


def toy_rsa():
    """Textbook RSA with tiny primes. Never use this for real security."""
    p, q = 61, 53
    n = p * q                       # 3233, public
    phi = (p - 1) * (q - 1)         # 3120, secret
    e = 17                          # public exponent, gcd(e, phi) == 1
    d = mod_inverse(e, phi)         # 2753, private exponent
    message = 65
    cipher = fast_pow(message, e, n)
    back = fast_pow(cipher, d, n)
    return n, e, d, message, cipher, back


if __name__ == "__main__":
    print("17 % 5 =", 17 % 5, "  -17 % 5 =", -17 % 5, "(Python keeps it in 0..4)")
    print("clock: 9 o'clock + 5 hours =", (9 + 5) % 12)
    print("gcd(252, 105) =", gcd(252, 105))
    print("extended_gcd(240, 46) =", extended_gcd(240, 46))
    print("inverse of 3 mod 11 =", mod_inverse(3, 11))
    print("fast_pow(3, 1000, 1000007) =", fast_pow(3, 1000, 1000007),
          " built-in pow:", pow(3, 1000, 1000007))
    n, e, d, m, c, back = toy_rsa()
    print(f"RSA n={n} e={e} d={d}: {m} -> {c} -> {back}")
