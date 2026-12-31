# Track 14 code: post-quantum cryptography

Code for [Track 14: Post-quantum cryptography](../../../content/books/tracks/T14-post-quantum-cryptography.md).

Everything except step 6 needs only Python 3.10 or newer, with no extra packages. The toy schemes use tiny numbers so you
can watch every step. **They are not safe. Never use them to protect real data.**

| File | What it shows | Book section |
|---|---|---|
| `01_why_rsa_breaks.py` | Toy RSA, then Shor's recipe (find a period, then gcd) with the quantum step done by brute force | 4 |
| `02_toy_lwe.py` | Learning with errors: encrypt bits, see that algebra recovers the key without noise and fails with it | 6 |
| `03_lamport_signature.py` | A hash-based one-time signature, and why it must be used only once | 8 |
| `04_mosca_risk.py` | Mosca's inequality as a Monte Carlo risk model: probability of exposure and expected loss | 10 |
| `05_crypto_inventory.py` | Scans a folder for RSA, elliptic-curve and Diffie-Hellman use and writes `inventory.csv` | 11 |
| `06_ml_kem_real.py` | Real ML-KEM-768 with the Open Quantum Safe library (optional, not run here) | 7 |

## Run

```bash
cd code/tracks/T14-pqc
python3 01_why_rsa_breaks.py
python3 02_toy_lwe.py
python3 03_lamport_signature.py
python3 04_mosca_risk.py
python3 05_crypto_inventory.py ../..      # scan the code folder
python3 06_ml_kem_real.py                 # explains itself if liboqs-python is missing
```

## What you should see

- Step 1 splits 15, 21 and 3233 into their prime factors and rebuilds the private key.
- Step 2 prints `OK` for decryption, `True` for the no-noise attack and `False` for the attack with noise.
- Step 3 accepts the real signature, rejects a changed message, and shows how a second signature leaks the key.
- Step 4 prints a table of systems with their chance of exposure and expected loss. The numbers depend on the assumed
  arrival time of a quantum computer, which is written at the top of the file: change it and run again.
