# Track T14: Post-quantum cryptography

**For:** anyone who wants to know how the internet's locks will survive quantum computers, from a curious beginner to a security or quantitative-finance student who needs the risk side · **Before this:** [CS Core C10: Cryptography](../cs-core/C10-cryptography.md) helps, but section 2 starts from zero · **Era:** 1976 to today · **Time:** about 60 minutes to read, 8 to 10 weeks for the roadmap

## What you'll be able to build

- A toy RSA key, broken with the same recipe Shor's quantum algorithm uses
- A tiny learning-with-errors (LWE) encryption, the idea inside the new ML-KEM standard
- A hash-based one-time signature, the idea inside SLH-DSA
- A quantum risk model: the chance that today's data is read later, and the expected loss, by Monte Carlo
- A scanner that finds quantum-vulnerable crypto in a code base, the first step of a real migration

All code is in [code/tracks/T14-pqc/](../../../code/tracks/T14-pqc/README.md). Steps 1 to 5 need only Python and were run
while this book was written. Step 6 uses a real ML-KEM library and was not run here.

The book climbs four levels. **Level 1** (sections 2 to 5) needs no maths. **Level 2** (6 to 9) explains how the new
schemes work. **Level 3** (10 to 12) is the risk and migration work that companies pay for today. **Level 4** (13 to 15)
is master's level: proofs, attacks and research.

---

## 1. How this field got here

| Year | Milestone | Why it matters |
|---|---|---|
| 1976 | **Diffie and Hellman** publish public-key key exchange | Two strangers can agree a secret over an open line |
| 1977 | **RSA** | Security rests on how hard it is to split a big number into its two prime factors |
| 1978 | **McEliece** code-based encryption | An early scheme with no known quantum attack, still standing today |
| 1979 | **Lamport and Merkle** hash-based signatures | Signatures that need only a hash function |
| 1985 | **Elliptic-curve cryptography** | Smaller keys than RSA; now in most phones and websites |
| 1994 | **Shor's algorithm** | A large enough quantum computer would break RSA, Diffie-Hellman and elliptic curves |
| 1996 | **Grover's algorithm** and **NTRU** | Grover speeds up brute-force search; NTRU is the first practical lattice scheme |
| 2005 | **Regev's learning with errors** | A hard problem with a proof behind it; the base of today's main standards |
| 2016 | **NIST opens its post-quantum competition** | 82 submissions from around the world over the next years |
| 2024 (Aug) | **FIPS 203, 204 and 205** published: ML-KEM, ML-DSA, SLH-DSA | The first post-quantum standards |
| 2025 (Mar) | **HQC** chosen as a backup key-exchange scheme | A code-based scheme in case lattices are ever broken |
| 2025 (May) | **Gidney's new estimate** | RSA-2048 could fall to fewer than a million noisy qubits in under a week, down from 20 million in 2019 |
| 2026 (Oct) | **NIST IR 8547 final** | RSA, ECDSA, EdDSA and Diffie-Hellman are discouraged after 2030 and no longer allowed in NIST standards after 2035 |

Facts in this table were checked in December 2026. FN-DSA (Falcon), the fourth signature standard, was still on its way
through NIST's approval process in April 2026: check NIST's site for its current status.

---

## Level 1: Beginner

## 2. Locks on the internet, in plain words

> **Real-life example:** When you pay a shop with UPI, your phone and your bank first agree on a secret key, then use it to scramble every message. Nobody listening on the Wi-Fi can read the amount or your PIN.

Two kinds of lock do this work.

- **Symmetric encryption** (AES): one shared key locks and unlocks. Fast, used for the actual data. Like a house key that you and your family copy.
- **Public-key cryptography** (RSA, elliptic curves): a **public key** anyone can use to lock, and a **private key** only you have to unlock. It solves the hard part: how do two strangers get a shared key in the first place? Like a post box: anyone can drop a letter in, only the owner has the key to open it.
- **Signatures** (RSA, ECDSA): the reverse. Only you can sign, anyone can check. This is how your phone knows an app update really came from the maker.

Every public-key scheme rests on a maths problem that is easy one way and very hard the other way. For RSA: multiplying two
large primes takes a millisecond; splitting the result back into those primes would take ordinary computers longer than the
age of the universe.

## 3. What a quantum computer is

An ordinary computer stores **bits**, each 0 or 1. A quantum computer stores **qubits**. A qubit can be in a mix of 0 and 1
(a **superposition**), and several qubits can be linked so that measuring one tells you about the others (**entanglement**).

> **Think of** a maze. An ordinary computer walks one path at a time. A quantum computer sets up waves that travel all paths, and arranges them so that waves along wrong paths cancel out and waves along the right path add up. It does not "try every answer at once and pick the best"; it only helps for problems with a hidden pattern the waves can find.

Today's machines have hundreds to a few thousand noisy qubits. Breaking RSA-2048 needs many more, kept stable for days.
Nobody knows exactly when that will exist, which is why section 10 treats the date as a risk to be measured.

## 4. Why RSA and elliptic curves break

Shor's algorithm turns factoring into **finding a period**. Pick a number `a`, and look at `a, a², a³, ...` taken mod `N`.
The sequence repeats with some period `r`. Once you know `r`, a little school maths (`gcd`, the greatest common divisor)
gives you the factors of `N`. Ordinary computers can only find `r` slowly. A quantum computer finds it fast with the
**quantum Fourier transform**, which detects repeating patterns the way your ear picks out a note.

Run `01_why_rsa_breaks.py`. It makes a toy RSA key, then splits `N` with Shor's recipe, doing the quantum step by brute force:

```text
Split 3233 = 61 x 53  (period of 552^x mod 3233 is 260)
Attacker rebuilds d = 2753 and reads the message: 42
```

The same trick, with a different period, breaks Diffie-Hellman and elliptic curves. That is why every public-key system in
use today needs replacing.

## 5. What survives: AES and hashes

Grover's algorithm speeds up blind search: finding one key out of `2ⁿ` takes about `2^(n/2)` quantum steps instead of
`2ⁿ`. That sounds scary, but those steps must run one after another on a huge, error-corrected machine. The standard
answer is simple: **use 256-bit keys** (AES-256, SHA-256 or bigger) and keep going. Symmetric crypto and hashes stay.

So the job is narrower than it first looks: replace **key exchange** and **signatures**, keep everything else.

---

## Level 2: Confident

## 6. Lattices and learning with errors

> **Picture** a city laid out on a perfect grid of streets. Someone gives you a point slightly off the grid and asks for the nearest crossing. With a 2D map it is easy. With a grid in 700 dimensions and a deliberately skewed map, nobody knows a fast way, even with a quantum computer.

That grid is a **lattice**. The problem used by the new standards is **learning with errors (LWE)**:

- There is a secret list of numbers `s`.
- You are given many equations `b = A·s + e (mod q)`, where `A` is random and `e` is a small **error** (noise).
- Find `s`.

Without the noise this is school algebra (Gaussian elimination). With the small noise it becomes a hard lattice problem.
Run `02_toy_lwe.py`:

```text
No noise: secret recovered by linear algebra? True
With noise: same attack recovers it?         False
Huge noise: 31 of 300 decryptions wrong. Noise must be small but not zero.
```

The noise is the whole trick: small enough that the honest user can round it away, large enough to hide the secret.
To encrypt a bit, the sender adds up a random selection of the public equations and adds `q/2` for a 1. The receiver
subtracts what the secret predicts; what is left is near 0 (a 0 bit) or near `q/2` (a 1 bit).

## 7. ML-KEM: the new key exchange (FIPS 203)

ML-KEM (built from the CRYSTALS-Kyber submission) is a **key encapsulation mechanism (KEM)**. Instead of "encrypt any
message", it does one job: give both sides the same random 32-byte secret.

1. **KeyGen:** Alice makes a public key and a private key.
2. **Encaps:** Bob uses Alice's public key to make a ciphertext and a shared secret.
3. **Decaps:** Alice opens the ciphertext with her private key and gets the same secret.

The diagram shows who sends what. Only the public key and the ciphertext cross the network; the shared secret never does.

```mermaid
sequenceDiagram
    participant A as Alice (phone)
    participant B as Bob (bank server)
    A->>A: KeyGen: public key + private key
    A->>B: public key (1,184 bytes)
    B->>B: Encaps: ciphertext + shared secret
    B->>A: ciphertext (1,088 bytes)
    A->>A: Decaps with private key: same shared secret
    Note over A,B: Both now encrypt with AES-256 using the shared secret
```

Its engine is **module-LWE**: LWE where the numbers are replaced by polynomials, which makes keys smaller and the maths
faster. The modulus is `q = 3329`, the same one our toy uses.

| Scheme | Public key | Ciphertext or share | Breaks with Shor? |
|---|---|---|---|
| X25519 (elliptic curve) | 32 bytes | 32 bytes | Yes |
| RSA-2048 | 256 bytes | 256 bytes | Yes |
| ML-KEM-768 | 1,184 bytes | 1,088 bytes | No known attack |

Bigger, but still small enough for the web. `06_ml_kem_real.py` runs the real thing if you install the Open Quantum Safe
library.

## 8. Signatures: ML-DSA, SLH-DSA and FN-DSA

- **ML-DSA** (FIPS 204, from CRYSTALS-Dilithium): lattice-based, the general-purpose choice. ML-DSA-65 has a 1,952-byte public key and a 3,309-byte signature.
- **SLH-DSA** (FIPS 205, from SPHINCS+): only hash functions, so its security rests on the most trusted assumption there is. Signatures are big (7,856 bytes for the small, slow version).
- **FN-DSA** (Falcon): lattice-based with very short signatures, harder to implement safely.

The idea behind SLH-DSA is old. Run `03_lamport_signature.py`: a Lamport signature reveals one of two secrets for every bit
of the message's hash. It is unforgeable, but only once: after two signatures, both secrets are known for about half the
positions and forgeries get easy. SLH-DSA builds a huge tree of such one-time keys so it can sign many times.

> **Real-life example:** A phone maker signs every software update. Phones last years, so a signature scheme picked today must still be trusted in 2040. That is why firmware signing is one of the first places hash-based signatures are being used.

## 9. Code-based schemes: HQC and McEliece

Lattices are not the only hard problem. **Error-correcting codes** (the maths that lets a scratched DVD still play) give
another: decoding a random code with errors is hard. **Classic McEliece** has stood since 1978 but has public keys of hundreds
of kilobytes. **HQC** has smaller keys and was picked by NIST in 2025 as a backup KEM, so that the world is not betting
everything on lattices.

---

## Level 3: Advanced

## 10. Quantum risk analysis: putting a number on the threat

Attackers can record encrypted traffic today and decrypt it once a quantum computer exists. This is **harvest now, decrypt
later**. Michele Mosca turned the question "should we worry yet?" into an inequality:

- `x` = years your data must stay secret
- `y` = years you need to move to post-quantum crypto
- `z` = years until a quantum computer can break today's public-key crypto

If `x + y > z`, you are already late: something you send today will be readable while it still matters.

Nobody knows `z`, so a risk analyst treats it as a **random variable**, estimates its distribution, and computes the
**probability of exposure** and the **expected loss** (probability times impact), exactly as a bank estimates credit or
market risk. Run `04_mosca_risk.py`:

```text
system                         x   y   P(x+y>z)  expected loss (cr)
UPI payment messages           1   4      0.00%                 0.0
Bank customer KYC records     10   6     56.58%               113.2
Health records                25   7    100.00%               150.0
```

The `z` distribution in the file is a teaching assumption, written at the top so you can change it. The method is the
point: rank systems by expected loss and migrate the worst first. If you study financial engineering, this is the same toolkit
as [Track T15](T15-financial-engineering.md): distributions, Monte Carlo, expected loss and stress scenarios.

## 11. Migrating a real organisation

The whole migration at a glance, with the loop that keeps it going as standards change:

```mermaid
flowchart TD
    A[Inventory: find RSA, ECC and DH in code, certificates, VPNs, devices] --> B[Rank systems by quantum risk: Mosca x + y vs z]
    B --> C{Data must stay secret for years?}
    C -- yes --> D[Hybrid key exchange first: X25519 + ML-KEM]
    C -- no --> E[Schedule with normal upgrades]
    D --> F[Build crypto-agility: one setting picks the algorithm]
    E --> F
    F --> G[Test key sizes and speed on old network gear]
    G --> H[Replace signatures and certificate chains]
    H --> I[Monitor new standards and attacks]
    I --> A
```

1. **Inventory.** Find every place that uses RSA, elliptic curves or Diffie-Hellman: code, libraries, TLS settings,
   certificates, VPNs, hardware security modules, smart cards. `05_crypto_inventory.py` does the code part for a folder.
2. **Rank** by risk (section 10) and by how long the data or device lives.
3. **Go hybrid first.** Combine a classical scheme with a post-quantum one, so the connection is safe if either holds. The
   hybrid key exchange `X25519MLKEM768` has been on by default in Chrome since late 2024, so a large share of web traffic
   already uses it.
4. **Build crypto-agility.** Hide the algorithm behind one interface and one setting, so the next change is a config edit,
   not a rewrite.
5. **Test sizes and speed.** Bigger keys can break old network gear that expects small handshakes.
6. **Replace signatures and certificates** last, because whole chains of trust (certificate authorities, firmware, payment
   cards) have to move together.

## 12. Where finance meets post-quantum crypto

Money systems keep data for decades (loans, KYC, contracts) and run on long chains of trust (card networks, interbank
messaging, trading links). That makes them some of the most exposed systems in Mosca's sense, and banking regulators in several
countries have asked banks for quantum-risk plans. Blockchains are a special case: many old coins sit at addresses whose
public keys are visible, and changing a signature scheme needs the whole network to agree.

---

## Level 4: Master's level

## 13. Proofs, parameters and attacks

- **Reductions.** Regev showed that solving random LWE is at least as hard as solving worst-case lattice problems (with a
  quantum reduction). Read what that does and does not promise: it is about families of parameters, not one concrete key size.
- **Concrete security.** Real parameters are set with the best known attacks (BKZ lattice reduction, the primal and dual
  attacks) and tools like the lattice estimator, which turn "hard" into an estimated number of operations.
- **Fast arithmetic.** The **number-theoretic transform (NTT)**, a Fourier transform over integers mod `q`, multiplies the
  polynomials in ML-KEM quickly; `q = 3329` was chosen so it works.
- **Side channels.** A correct scheme can still leak through timing or power. In 2024 the "KyberSlash" findings showed
  timing leaks from a division step in several Kyber implementations. Constant-time code and masking are research fields of
  their own.
- **Formal verification.** Teams now prove implementations correct with tools such as EasyCrypt and Jasmin.

## 14. The other side: quantum computers for risk analysis

Quantum computers may also help the risk analyst. **Quantum amplitude estimation** can estimate a probability or an expected
value with error shrinking like `1/M` in the number of runs `M`, instead of `1/√M` for ordinary Monte Carlo: a quadratic
speed-up. Woerner and Egger showed how to compute value at risk this way. It needs error-corrected hardware to beat a
classical computer, so it is research today, but it is a natural master's topic for someone in quantitative finance.

## 15. Roadmap

| Weeks | Do |
|---|---|
| 1 | Sections 2 to 5. Run step 1. Explain to a friend why AES survives and RSA does not |
| 2 to 3 | Linear algebra mod `q`, then sections 6 and 7. Change the noise in step 2 and find where decryption starts failing |
| 4 | Signatures (section 8). Extend step 3 into a Merkle tree that signs 8 messages |
| 5 | Risk (section 10). Replace the triangular `z` with your own distribution and add a stress scenario |
| 6 | Inventory and hybrid TLS (section 11). Scan a real open-source project and write a one-page migration plan |
| 7 to 8 | Install liboqs, run step 6, benchmark ML-KEM against X25519 on your laptop |
| 9 to 10 | Pick a master's project from "Try this next" |

## 16. Jobs and next steps

Post-quantum migration engineer, cryptography engineer, security architect, applied cryptography researcher and
quantum-risk analyst in banks and consultancies. Strong candidates mix three skills: coding, enough maths to read a scheme,
and the ability to explain risk to non-technical managers.

## Key terms

- **Public-key cryptography**, **key exchange**, **signature**, **symmetric encryption**
- **Qubit**, **superposition**, **entanglement**, **Shor's algorithm**, **Grover's algorithm**, **quantum Fourier transform**
- **Lattice**, **learning with errors (LWE)**, **module-LWE**, **noise**, **NTT**
- **KEM** (encaps, decaps), **ML-KEM**, **ML-DSA**, **SLH-DSA**, **FN-DSA**, **HQC**, **Classic McEliece**
- **Harvest now, decrypt later**, **Mosca's inequality**, **expected loss**, **hybrid key exchange**, **crypto-agility**, **side channel**

## Check yourself

1. Why does a quantum computer threaten RSA but not AES-256? *(Answer: Shor's algorithm finds the hidden period that factors RSA's modulus in polynomial time. For AES, Grover only gives a square-root speed-up on brute force, so a 256-bit key still needs about 2^128 sequential quantum steps.)*
2. In LWE, what would happen if the error `e` were always 0? *(Answer: the equations become ordinary linear algebra and Gaussian elimination recovers the secret, as step 2 shows.)*
3. Your company stores medical records for 30 years and needs 6 years to migrate. Experts think a quantum computer is 15 years away. What does Mosca say? *(Answer: x + y = 36 > z = 15, so records sent today are already at risk; migration is overdue.)*
4. Why do companies deploy hybrid key exchange instead of switching straight to ML-KEM? *(Answer: the connection stays safe if either the classical or the post-quantum part holds, which protects against an unexpected break in the new scheme or a bug in its code.)*

## Try this next

1. **Merkle tree signatures.** Turn the Lamport code into a scheme that signs 8 messages under one public key (the root of a hash tree).
2. **A real risk model.** In `04_mosca_risk.py`, replace the triangular distribution with one built from published expert surveys, add a cost range instead of one number, and report the 95th percentile loss, not only the mean.
3. **Benchmark.** With liboqs, time 1,000 ML-KEM-768 and X25519 key exchanges and compare bytes on the wire.
4. **Master's-size project.** Implement ML-KEM from FIPS 203 in Python for learning only, check it against the official test vectors, then measure whether its decapsulation time depends on the secret.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../../guides/how-to-read-a-paper.md).

1. [Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer](https://arxiv.org/abs/quant-ph/9508027) (Shor, 1995). Read the introduction and the factoring section; redo the period-finding example by hand.
2. [On Lattices, Learning with Errors, Random Linear Codes, and Cryptography](https://arxiv.org/abs/2401.03703) (Regev, journal version 2009). Read sections 1 and 5 (the encryption scheme), then compare it line by line with `02_toy_lwe.py`.
3. [FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://doi.org/10.6028/NIST.FIPS.203) (NIST, 2024). The standard itself; read the algorithms in section 6 and 7 with the code open.
4. [Cybersecurity in an era with quantum computers: will we be ready?](https://ia.cr/2015/1075) (Mosca, 2015). Short; the source of the x, y, z inequality.
5. [How to factor 2048 bit RSA integers with less than a million noisy qubits](https://arxiv.org/abs/2505.15917) (Gidney, 2025). Skim for the resource estimates and how they changed since 2019.
6. [Quantum Risk Analysis](https://arxiv.org/abs/1806.06893) (Woerner and Egger, 2018). The bridge to finance: value at risk with amplitude estimation.

**Back to:** [Contents](../../reference/contents.md)
