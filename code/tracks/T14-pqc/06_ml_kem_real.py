"""Track T14, step 6: the real thing, ML-KEM (FIPS 203), with a tested library.

Needs liboqs-python (Open Quantum Safe):
    pip install liboqs-python        # builds liboqs the first time; needs cmake and a C compiler
If it is not installed, this script explains what it would do and exits.
NOT run where this book was written (no liboqs there).

Run: python3 06_ml_kem_real.py
"""
try:
    import oqs
except ImportError:
    print("liboqs-python is not installed. With it, this script would:")
    print("  1. make an ML-KEM-768 key pair (Alice)")
    print("  2. let Bob encapsulate: he gets a ciphertext and a 32-byte shared secret")
    print("  3. let Alice decapsulate the ciphertext and get the same secret")
    raise SystemExit(0)

ALG = "ML-KEM-768"
with oqs.KeyEncapsulation(ALG) as alice, oqs.KeyEncapsulation(ALG) as bob:
    public_key = alice.generate_keypair()
    ciphertext, secret_bob = bob.encap_secret(public_key)
    secret_alice = alice.decap_secret(ciphertext)
    print(f"{ALG}: public key {len(public_key)} B, ciphertext {len(ciphertext)} B")
    print("shared secrets match:", secret_alice == secret_bob)
