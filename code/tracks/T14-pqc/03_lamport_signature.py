"""Track T14, step 3: a hash-based one-time signature (Lamport, 1979).

Security rests only on the hash function, which quantum computers
weaken but do not break. SLH-DSA (SPHINCS+) builds on this idea.

Run: python3 03_lamport_signature.py
"""
import hashlib
import secrets

H = lambda data: hashlib.sha256(data).digest()


def keygen():
    sk = [[secrets.token_bytes(32) for _ in range(2)] for _ in range(256)]
    pk = [[H(x) for x in pair] for pair in sk]
    return sk, pk


def bits(message: bytes):
    digest = int.from_bytes(H(message), "big")
    return [(digest >> (255 - i)) & 1 for i in range(256)]


def sign(sk, message):
    return [sk[i][b] for i, b in enumerate(bits(message))]   # reveal one secret per bit


def verify(pk, message, sig):
    return all(H(s) == pk[i][b] for i, (s, b) in enumerate(zip(sig, bits(message))))


if __name__ == "__main__":
    sk, pk = keygen()
    msg = b"Pay Asha 500 rupees"
    sig = sign(sk, msg)
    print("signature valid:          ", verify(pk, msg, sig))
    print("changed message accepted? ", verify(pk, b"Pay Asha 5000 rupees", sig))
    print(f"sizes: public key {sum(len(x) for p in pk for x in p)} bytes, signature {sum(map(len, sig))} bytes")

    # Why 'one-time': a second signature reveals more of the secret key.
    sig2 = sign(sk, b"another message")
    known = {(i, b) for i, b in enumerate(bits(msg))} | {(i, b) for i, b in enumerate(bits(b"another message"))}
    both = sum(1 for i in range(256) if (i, 0) in known and (i, 1) in known)
    print(f"after two signatures, both secrets are known for {both} of 256 positions: forgeries get easy")
