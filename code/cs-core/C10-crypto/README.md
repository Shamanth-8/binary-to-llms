# CS Core 10 code: cryptography for engineers

Code for [CS Core 10: Cryptography for engineers](../../../content/books/cs-core/C10-cryptography.md).

**Teaching-only warning.** Files named `toy_*.py` use tiny numbers and textbook formulas so you
can see every step. They are deliberately insecure. Never use them to protect real data. For real
work use the `cryptography` library the way `real_crypto.py` does, or `argon2-cffi` for passwords.

## Files

| File | What it shows | Needs |
|---|---|---|
| `toy_ciphers.py` | Caesar cipher and brute force, XOR, one-time pad, and why reusing a pad leaks | Python only |
| `block_modes.py` | AES-ECB leaking repeated blocks (demo only) vs AES-GCM with tamper detection | `cryptography` |
| `hashing_and_mac.py` | SHA-256 avalanche effect, HMAC with constant-time compare, scrypt password hashing | Python only |
| `toy_rsa.py` | Textbook RSA with p=61, q=53, e=17; toy signatures; cracking it by factoring n | Python only |
| `toy_dh_and_ecc.py` | Diffie-Hellman with p=23, g=5; a tiny elliptic curve y^2 = x^3 + 2x + 2 mod 17; ECDH | Python only |
| `real_crypto.py` | Ed25519 signatures, X25519 + HKDF + AES-GCM, Fernet | `cryptography` |
| `mini_pki.py` | A local root CA signs a server certificate; checks signature, name and dates | `cryptography` |
| `randomness.py` | Why `random` is predictable and `secrets` is what you use for tokens | Python only |
| `test_crypto.py` | 20 tests covering every file above | `pytest` (or plain `python3`) |

## How to run

```bash
cd code/cs-core/C10-crypto
python3 -m venv /tmp/c10venv && source /tmp/c10venv/bin/activate   # keep the venv out of this folder
pip install cryptography pytest

python3 toy_ciphers.py
python3 block_modes.py
python3 hashing_and_mac.py
python3 toy_rsa.py
python3 toy_dh_and_ecc.py
python3 real_crypto.py
python3 mini_pki.py
python3 randomness.py

python3 -m pytest -q -p no:cacheprovider     # or: python3 test_crypto.py
```

Everything runs offline; nothing touches the network.

## What was tested

Tested on 2026-12-27 with Python 3.13 and `cryptography` 50.0.1 on Linux. All 20 tests pass, and
every script was run and its output checked:

- Caesar: "Attack at dawn" with shift 3 gives "Dwwdfn dw gdzq"; brute force finds key 3
- One-time pad round trip, and c1 XOR c2 == m1 XOR m2 when the pad is reused
- ECB on four identical 16-byte blocks gives 3 repeated ciphertext blocks; GCM raises `InvalidTag`
  when one ciphertext bit or the associated data changes
- SHA-256("abc") matches the published test vector; a one-character change flips about half the bits
- HMAC rejects a changed message and a wrong key; scrypt hashes differ per salt and verify correctly
- RSA: n=3233, d=2753, 65 encrypts to 2790; all 3233 messages round-trip; factoring recovers d
- DH: A=8, B=19, shared secret 2. Curve: G=(5,1) has order 19, 2G=(6,3), every multiple is on the
  curve, ECDH agrees for all 18x18 key pairs
- Ed25519 rejects a tampered message; X25519 + HKDF + AES-GCM and Fernet round-trip
- The certificate is valid for shop.example, rejected for evil.example and for a different CA

The block-mode hex shown in the lesson changes every run, because the key is random.
