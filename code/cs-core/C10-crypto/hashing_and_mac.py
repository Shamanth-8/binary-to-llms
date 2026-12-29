"""Hashes, the avalanche effect, HMAC, and password hashing. Standard library only."""
import hashlib
import hmac
import os


def sha256_hex(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def bit_difference(a_hex: str, b_hex: str) -> int:
    return bin(int(a_hex, 16) ^ int(b_hex, 16)).count("1")


def make_tag(key: bytes, message: bytes) -> str:
    return hmac.new(key, message, hashlib.sha256).hexdigest()


def check_tag(key: bytes, message: bytes, tag: str) -> bool:
    return hmac.compare_digest(make_tag(key, message), tag)   # constant-time compare


def hash_password(password: str, n: int = 2**14, r: int = 8, p: int = 1) -> str:
    """scrypt: salted and deliberately slow and memory-hungry."""
    salt = os.urandom(16)
    dk = hashlib.scrypt(password.encode(), salt=salt, n=n, r=r, p=p, dklen=32)
    return f"scrypt${n}${r}${p}${salt.hex()}${dk.hex()}"


def verify_password(password: str, stored: str) -> bool:
    _, n, r, p, salt_hex, dk_hex = stored.split("$")
    dk = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt_hex),
                        n=int(n), r=int(r), p=int(p), dklen=32)
    return hmac.compare_digest(dk.hex(), dk_hex)


if __name__ == "__main__":
    h1, h2 = sha256_hex(b"hello world"), sha256_hex(b"hello worle")
    print(h1); print(h2)
    print("bits that differ out of 256:", bit_difference(h1, h2))
    key = os.urandom(32)
    tag = make_tag(key, b"amount=100&to=ravi")
    print("HMAC ok:", check_tag(key, b"amount=100&to=ravi", tag))
    print("HMAC on edited message:", check_tag(key, b"amount=900&to=ravi", tag))
    stored = hash_password("correct horse battery staple")
    print(stored[:60], "...")
    print("right password:", verify_password("correct horse battery staple", stored))
    print("wrong password:", verify_password("password123", stored))
