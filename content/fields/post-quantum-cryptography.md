---
name: "Post-quantum cryptography"
floor: security
languages: [python, c, rust, go]
books: [T14, C10]
order: 76
---

New locks for the internet that quantum computers cannot pick.

## What it is

Almost every secure connection today uses RSA or elliptic curves to agree a secret key. A large quantum computer would break both. Post-quantum cryptography replaces them with schemes built on problems that quantum computers do not solve quickly, such as noisy equations on lattices and error-correcting codes. The first standards arrived in 2024, and migration has deadlines: NIST discourages RSA and elliptic curves after 2030 and drops them from its standards after 2035 (checked December 2026).

> **Real-life example:** Someone records your bank's encrypted traffic today and stores it. If a quantum computer arrives in fifteen years, they can read it then. Loan records and health files still matter in fifteen years, so they need post-quantum protection now.

## The main ideas

- **Shor's algorithm:** why RSA and elliptic curves fall
- **Grover's algorithm:** why AES-256 and SHA-256 survive
- **Learning with errors:** the lattice problem behind ML-KEM and ML-DSA
- **Hash-based signatures:** SLH-DSA, the most conservative choice
- **Quantum risk:** Mosca's inequality, harvest now and decrypt later, expected loss
- **Hybrid key exchange and crypto-agility:** how real systems migrate

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Public keys, private keys and signatures, in plain words
2. What a qubit is, and what a quantum computer can and cannot do
3. Break a toy RSA key with Shor's recipe (T14, step 1)
4. Explain why AES-256 is still fine

**Build this first:** Run the toy RSA attack, then change the primes and watch how fast the brute-force period search slows down.

### Level 2: Confident

- Solve equations mod q, then encrypt with toy learning with errors
- Explain ML-KEM's three steps: key generation, encapsulation, decapsulation
- Sign with a Lamport one-time signature and explain why it is one-time
- Compare key and signature sizes of RSA, X25519, ML-KEM, ML-DSA and SLH-DSA

### Level 3: Advanced

- Model quantum risk with Monte Carlo and rank systems by expected loss
- Inventory a code base for quantum-vulnerable crypto
- Set up hybrid TLS and measure the handshake size
- Write a migration plan with crypto-agility

### Level 4: Master's level

- Worst-case to average-case reductions for LWE
- Concrete security estimates and lattice reduction (BKZ)
- Side channels and constant-time implementation
- Quantum amplitude estimation for risk analysis

**A master's-size project:** Implement ML-KEM from FIPS 203 for learning only, pass the official test vectors, then measure whether decapsulation time leaks anything about the secret.

## Learn it, level by level

**1. Beginner.** Today's public-key locks (RSA, elliptic curves) rest on factoring and discrete logarithms. Shor's algorithm solves both on a large quantum computer. Symmetric ciphers and hashes only lose half their strength to Grover's algorithm, so AES-256 stays safe.

**2. Confident.** The replacements rest on other hard problems. **Learning with errors** hides a secret behind slightly noisy equations; ML-KEM (key exchange) and ML-DSA (signatures) use it. **Hash-based** signatures (SLH-DSA) need only a hash function. Keys and signatures are larger than before, but practical.

**3. Advanced.** Real migration starts with an **inventory** of where vulnerable crypto lives, ranks systems by **quantum risk** (data lifetime plus migration time against the time to a quantum computer), deploys **hybrid** key exchange, and builds **crypto-agility** so the next change is easy.

**4. Master's level.** Master's level: security reductions, concrete parameter estimates with lattice reduction, constant-time implementation and side channels, and the open question of how fast large fault-tolerant quantum computers will arrive.

## See it in code

```python
# How many guesses does brute force need? Classical vs Grover (about the square root).
for name, bits in [("AES-128", 128), ("AES-256", 256)]:
    print(f"{name}: classical 2^{bits} guesses, Grover about 2^{bits // 2}")

# Shor breaks RSA and elliptic curves outright, so key size does not save them.
sizes = {"RSA-2048 public key": 256, "X25519 public key": 32,
         "ML-KEM-768 public key": 1184, "ML-DSA-65 signature": 3309, "SLH-DSA-128s signature": 7856}
for name, nbytes in sizes.items():
    print(f"{name:24} {nbytes:5} bytes")
```

**What you should see:** AES-256 still needs about 2^128 quantum guesses, which is why it survives. The table shows the price of post-quantum safety: bigger keys and signatures. Track T14 has the full working code.

```text
AES-128: classical 2^128 guesses, Grover about 2^64
AES-256: classical 2^256 guesses, Grover about 2^128
RSA-2048 public key        256 bytes
X25519 public key           32 bytes
ML-KEM-768 public key     1184 bytes
ML-DSA-65 signature       3309 bytes
SLH-DSA-128s signature    7856 bytes
```

## Tools you will meet

- Open Quantum Safe (liboqs)
- OpenSSL 3.5 or newer
- The lattice estimator
- Wireshark, to see handshake sizes

## Where it can lead

- Post-quantum migration engineer
- Cryptography engineer
- Quantum-risk analyst in banking

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer](https://arxiv.org/abs/quant-ph/9508027) (Shor, 1995). Paper. Read the introduction and the factoring section, then redo period finding for N = 21 by hand.
2. [On Lattices, Learning with Errors, Random Linear Codes, and Cryptography](https://arxiv.org/abs/2401.03703) (Regev, journal version 2009). Paper. Read the encryption scheme and compare it with the toy in T14.
3. [Cybersecurity in an era with quantum computers: will we be ready?](https://ia.cr/2015/1075) (Mosca, 2015). Paper. Short. Apply its inequality to three systems you know.
4. [FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://doi.org/10.6028/NIST.FIPS.203) (NIST, 2024). Standard. Read the algorithm pages with code open.
5. [How to factor 2048 bit RSA integers with less than a million noisy qubits](https://arxiv.org/abs/2505.15917) (Gidney, 2025). Paper. Note how the estimate changed since 2019, and what that means for Mosca's z.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
