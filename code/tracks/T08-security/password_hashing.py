"""
Track 8, build-along (c), part 1: why plain SHA-256 is a bad way to store passwords.

Runs with the Python standard library only. If you have 'bcrypt' or 'argon2-cffi'
installed it shows them too (pip install bcrypt argon2-cffi), but it works without them.

Usage:
    python3 password_hashing.py
"""

import hashlib
import hmac
import os
import time

# A tiny "leaked password list". Real lists (from old public breaches) hold millions.
COMMON_PASSWORDS = ["123456", "password", "qwerty", "iloveyou", "india@123",
                    "admin", "letmein", "welcome1", "abc123", "monkey"]


def sha256_hex(text: str) -> str:
    return hashlib.sha256(text.encode()).hexdigest()


def demo_plain_sha256() -> None:
    print("1) Plain SHA-256, no salt")
    stored = sha256_hex("india@123")          # what a careless site stores
    print(f"   stored hash: {stored[:24]}...")

    # Problem A: same password -> same hash, for every user, on every site.
    print(f"   same password again gives the same hash: {sha256_hex('india@123') == stored}")

    # Problem B: it is FAST. An attacker hashes a word list and compares.
    start = time.perf_counter()
    for guess in COMMON_PASSWORDS:
        if sha256_hex(guess) == stored:
            print(f"   cracked by word list: '{guess}'")
    took = time.perf_counter() - start
    rate = 100_000
    t0 = time.perf_counter()
    for i in range(rate):
        hashlib.sha256(str(i).encode()).digest()
    per_sec = rate / (time.perf_counter() - t0)
    print(f"   word list took {took*1000:.2f} ms; this laptop does ~{per_sec:,.0f} SHA-256/s "
          f"on one core (GPUs do billions)\n")


def hash_password_scrypt(password: str) -> str:
    """Salted, deliberately slow hash from the standard library (scrypt)."""
    salt = os.urandom(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32)
    return f"scrypt${salt.hex()}${digest.hex()}"


def verify_password_scrypt(password: str, stored: str) -> bool:
    _, salt_hex, digest_hex = stored.split("$")
    digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt_hex),
                            n=2**14, r=8, p=1, dklen=32)
    return hmac.compare_digest(digest.hex(), digest_hex)  # constant-time compare


def demo_salted_slow_hash() -> None:
    print("2) Salted, slow hash (scrypt from hashlib)")
    a = hash_password_scrypt("india@123")
    b = hash_password_scrypt("india@123")
    print(f"   user A: {a[:40]}...")
    print(f"   user B: {b[:40]}...")
    print(f"   same password, different stored values: {a != b}  (the salt is random)")
    t0 = time.perf_counter()
    ok = verify_password_scrypt("india@123", a)
    took = time.perf_counter() - t0
    print(f"   correct password verifies: {ok}; wrong one: {verify_password_scrypt('India@123', a)}")
    print(f"   one check took {took*1000:.0f} ms. Fine for a login, painful for a million guesses.\n")


def demo_libraries() -> None:
    print("3) What you should use in real projects")
    try:
        import bcrypt  # type: ignore
        h = bcrypt.hashpw(b"india@123", bcrypt.gensalt(rounds=12))
        print(f"   bcrypt: {h.decode()[:30]}...  verify: {bcrypt.checkpw(b'india@123', h)}")
    except ImportError:
        print("   bcrypt not installed (pip install bcrypt). Format looks like $2b$12$<salt+hash>")
    try:
        from argon2 import PasswordHasher  # type: ignore
        ph = PasswordHasher()
        h = ph.hash("india@123")
        print(f"   argon2id: {h[:40]}...  verify: {ph.verify(h, 'india@123')}")
    except ImportError:
        print("   argon2-cffi not installed (pip install argon2-cffi). Argon2id is the "
              "current OWASP first choice.")
    print("   Rule: never invent your own scheme. Use argon2id, scrypt or bcrypt via a library.")


if __name__ == "__main__":
    demo_plain_sha256()
    demo_salted_slow_hash()
    demo_libraries()
