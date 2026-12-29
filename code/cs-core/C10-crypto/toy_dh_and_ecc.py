"""TEACHING ONLY. Diffie-Hellman and elliptic-curve Diffie-Hellman with tiny numbers."""


# ---------- classic Diffie-Hellman ----------
def dh_demo(p=23, g=5, a=6, b=15):
    A = pow(g, a, p)            # Alice sends A in public
    B = pow(g, b, p)            # Bob sends B in public
    return A, B, pow(B, a, p), pow(A, b, p)   # both secrets should match


# ---------- a tiny elliptic curve: y^2 = x^3 + 2x + 2 (mod 17) ----------
P_MOD, A_COEF, B_COEF = 17, 2, 2
G = (5, 1)                      # a generator point; its group has 19 points (counting infinity)
INF = None                      # the "point at infinity", the identity element


def on_curve(pt) -> bool:
    if pt is INF:
        return True
    x, y = pt
    return (y * y - (x ** 3 + A_COEF * x + B_COEF)) % P_MOD == 0


def add(p1, p2):
    if p1 is INF:
        return p2
    if p2 is INF:
        return p1
    (x1, y1), (x2, y2) = p1, p2
    if x1 == x2 and (y1 + y2) % P_MOD == 0:
        return INF                                   # P + (-P) = infinity
    if p1 == p2:
        s = (3 * x1 * x1 + A_COEF) * pow(2 * y1, -1, P_MOD)   # tangent slope
    else:
        s = (y2 - y1) * pow(x2 - x1, -1, P_MOD)               # chord slope
    s %= P_MOD
    x3 = (s * s - x1 - x2) % P_MOD
    y3 = (s * (x1 - x3) - y1) % P_MOD
    return (x3, y3)


def scalar_mult(k: int, pt):
    """Double-and-add: k*P in about log2(k) steps."""
    result, addend = INF, pt
    while k:
        if k & 1:
            result = add(result, addend)
        addend = add(addend, addend)
        k >>= 1
    return result


def group_order(pt) -> int:
    k, q = 1, pt
    while q is not INF:
        q = add(q, pt)
        k += 1
    return k


if __name__ == "__main__":
    A, B, s_alice, s_bob = dh_demo()
    print(f"DH: A={A} B={B} Alice's secret={s_alice} Bob's secret={s_bob}")
    print("order of G:", group_order(G))
    a, b = 3, 7                             # private scalars
    QA, QB = scalar_mult(a, G), scalar_mult(b, G)
    print("Alice public:", QA, " Bob public:", QB)
    print("shared point:", scalar_mult(a, QB), scalar_mult(b, QA))
