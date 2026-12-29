# CS Core C10: Cryptography for engineers

**For:** anyone who stores passwords, calls an HTTPS API or signs a release, and wants to know what is really protecting them · **Before this:** [Lesson 10](../main-path/10-the-internet-and-the-web.md), [CS Core 1](C01-discrete-math-and-logic.md) · **Time to read:** about 50 minutes, plus 2 hours of building

## What you'll learn

- What cryptography promises (secrecy, integrity, authenticity) and what it cannot do
- How the field got here, from Caesar and Enigma to AES and post-quantum standards
- XOR, the one-time pad, symmetric and asymmetric keys
- Block ciphers, modes of operation, why ECB is bad and why AES-GCM is the default
- Hash functions, HMAC, and the right way to store passwords
- The maths of public-key crypto: RSA, Diffie-Hellman and elliptic curves, worked with tiny numbers
- Signatures, certificates and PKI, and how TLS puts all of it together
- Why "never roll your own crypto" is the most important rule, and which library to use instead

All code is in [code/cs-core/C10-crypto/](../../../code/cs-core/C10-crypto/README.md).

> **Teaching-only warning.** Files named `toy_*.py` use tiny numbers and textbook formulas so you can see every step. They are deliberately breakable. Never use them, or anything you write yourself after reading them, to protect real data.

---

## 1. What cryptography is for

Cryptography protects information when someone hostile can see or touch it. It gives you four guarantees:

| Goal | Question it answers | Tool |
|---|---|---|
| **Confidentiality** | Can only the right people read it? | Encryption |
| **Integrity** | Was it changed on the way? | Hashes, MACs, AEAD |
| **Authenticity** | Did it really come from who it claims? | MACs, digital signatures |
| **Non-repudiation** | Can the sender later deny sending it? | Digital signatures |

It does not protect a hacked laptop, a phished user or a bug in your app. Most breaches go around the crypto, not through it.

One rule shapes the whole field. In 1883 Auguste Kerckhoffs wrote that a system should stay secure even if the enemy knows everything about it except the key. This is **Kerckhoffs's principle**. AES, RSA and TLS are all fully public. Their safety lives only in the secret key. "Nobody knows how my algorithm works" is not security.

## 2. How this field got here

| Year | Event | Why it matters |
|---|---|---|
| about 50 BC | **Caesar cipher**: shift each letter by 3 | Only 25 useful keys, so try them all |
| 1917 | Gilbert Vernam's XOR cipher, the basis of the one-time pad | Unbreakable if used correctly |
| 1930s to 1945 | **Enigma**, the German rotor machine | Broken first by Polish mathematicians led by Marian Rejewski, then at Bletchley Park, where Alan Turing helped design the Bombe machines |
| 1949 | Claude Shannon's paper on secrecy systems | Proved the one-time pad is perfectly secret; crypto becomes mathematics |
| 1976 | **Diffie-Hellman** key exchange ("New Directions in Cryptography") | Two strangers can agree a secret over a public line |
| 1977 | **DES** becomes a US federal standard; **RSA** invented by Rivest, Shamir and Adleman | First public standard cipher; first practical public-key system |
| 1998 | A purpose-built machine brute-forces a DES key in days | 56-bit keys are too short |
| 2001 | **AES** (Rijndael, by Joan Daemen and Vincent Rijmen) published by NIST | Today's standard block cipher |
| 2018 | **TLS 1.3** | Faster, simpler, forward secrecy always on |
| August 2024 | NIST publishes **FIPS 203, 204 and 205** | First post-quantum standards: ML-KEM, ML-DSA, SLH-DSA |

The British agency GCHQ found public-key ideas a few years before 1976 but kept them secret until 1997.

## 3. Caesar, XOR and the one-time pad

A **cipher** turns **plaintext** into **ciphertext** using a **key**. Caesar's cipher shifts letters:

```python
# toy_ciphers.py (TEACHING ONLY)
def caesar(text, shift):
    out = []
    for ch in text:
        if ch.isalpha():
            base = ord("A") if ch.isupper() else ord("a")
            out.append(chr((ord(ch) - base + shift) % 26 + base))
        else:
            out.append(ch)
    return "".join(out)

print(caesar("Attack at dawn", 3))        # Dwwdfn dw gdzq
```

With 26 possible keys an attacker just tries all of them (`caesar_brute_force`). Lesson: **the key space must be huge**. A 128-bit key has 2^128 (about 3.4 x 10^38) possibilities; at a trillion guesses a second that takes far longer than the age of the universe.

**XOR** (exclusive or, from Lesson 2) is the workhorse of symmetric crypto. `a XOR b` is 1 when the bits differ. It has a magic property: `(m XOR k) XOR k = m`. XOR with the key to encrypt, XOR again to decrypt.

The **one-time pad** XORs the message with a truly random key as long as the message, used once. Shannon proved the ciphertext then says nothing at all about the message. Why don't we use it everywhere? The key is as long as the data and must be shared secretly in advance. And if you reuse a pad:

```
c1 = m1 XOR k,  c2 = m2 XOR k   =>   c1 XOR c2 = m1 XOR m2
```

The key cancels and an attacker gets the XOR of two messages, often enough to recover both. The US Venona project broke Soviet messages because some pads were reused. This pattern returns with AES-GCM nonces.

## 4. Symmetric versus asymmetric

| | Symmetric | Asymmetric (public-key) |
|---|---|---|
| Keys | One shared secret key | A key pair: public (share with anyone) and private (never share) |
| Speed | Very fast, often built into the CPU (AES-NI on x86) | Hundreds to thousands of times slower |
| Examples | AES, ChaCha20 | RSA, Diffie-Hellman, elliptic curves, ML-KEM |

Real systems use both: public-key crypto agrees a fresh symmetric key, which then encrypts the data. This is **hybrid encryption**; TLS (section 15) is the classic example.

## 5. Block ciphers and modes: why ECB is bad

A **block cipher** like AES encrypts one 16-byte block with a 128, 192 or 256-bit key, using 10 to 14 rounds of substitutions, shuffles and key XORs so every output bit depends on every input bit. Longer messages need a **mode of operation**.

**ECB (electronic codebook)** encrypts each block on its own. Same input block, same output block, always:

```
$ python3 block_modes.py
8d987da8c1c6beb6de527de2bb2e90fd      <- "YELLOW SUBMARINE"
8d987da8c1c6beb6de527de2bb2e90fd      <- same again
8d987da8c1c6beb6de527de2bb2e90fd
8d987da8c1c6beb6de527de2bb2e90fd
3ab74eacf74424be46f6c30e0f6a6a21      <- "different block!"
ECB repeated ciphertext blocks: 3
```

Plaintext patterns show straight through. Encrypt a picture of Tux, the Linux penguin, with ECB and its outline stays clearly visible. Never use ECB.

Better modes hide repeats by mixing in something that changes:

| Mode | Idea | Notes |
|---|---|---|
| CBC | XOR each block with the previous ciphertext block before encrypting; start with a random IV | Gives secrecy only, not integrity; padding errors led to "padding oracle" attacks |
| CTR | Encrypt a counter (nonce + 1, + 2, ...) to make a keystream, XOR it with the data | Turns a block cipher into a stream cipher; never reuse a nonce |
| **GCM** | CTR mode plus an authentication tag computed over the ciphertext | **AEAD**: secrecy and integrity together |

**AEAD** (authenticated encryption with associated data) encrypts the message and also protects unencrypted data you attach, like a header. Change one bit anywhere and decryption fails:

```python
# block_modes.py
import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

key = AESGCM.generate_key(bit_length=256)
nonce = os.urandom(12)                       # 96 bits, NEVER reuse with the same key
ct = AESGCM(key).encrypt(nonce, b"secret", b"user=42")
AESGCM(key).decrypt(nonce, ct, b"user=42")   # b"secret"
# flip one bit of ct, or change b"user=42"  ->  raises InvalidTag
```

The one rule of GCM: a **(key, nonce) pair must never repeat**. Reuse leaks the XOR of two plaintexts (section 3 again) and lets an attacker forge tags. Random 96-bit nonces are fine for a moderate number of messages per key; huge systems use counters or rotate keys. **ChaCha20-Poly1305** is the other common AEAD, fast on phones without AES hardware.

## 6. Hash functions

A **cryptographic hash** turns any input into a short fixed-size **digest** (SHA-256 gives 256 bits). Three properties matter:

1. **Preimage resistance:** given a digest, you can't find an input that produces it.
2. **Second-preimage resistance:** given one input, you can't find another with the same digest.
3. **Collision resistance:** you can't find any two inputs with the same digest.

Plus the **avalanche effect**: change one character and about half the output bits flip.

```
$ python3 hashing_and_mac.py
b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9   hello world
c4a8fb495a534f6cc9a0f1bbf1c683629b14aca39530b5ccd63937b1edd8eb08   hello worle
bits that differ out of 256: 124
```

By the **birthday paradox** (among 23 people, two probably share a birthday), n-bit hash collisions appear after about 2^(n/2) tries, so SHA-256 has about 128-bit collision security.

| Hash | Status |
|---|---|
| MD5 (1992) | Broken: collisions are easy. Fine only for non-security checksums |
| SHA-1 (1995) | Broken: public collision in 2017. Git now also supports SHA-256 repositories |
| SHA-256, SHA-512 (SHA-2, 2001) | Safe and everywhere |
| SHA-3 (Keccak, standardised 2015) | Safe, different internal design, a backup to SHA-2 |
| BLAKE2, BLAKE3 | Safe and very fast |

Uses: file integrity, Git commits, signatures (you sign the hash), deduplication.

## 7. HMAC: integrity with a key

A plain hash proves nothing about who made it: an attacker who changes the message just recomputes the hash. A **MAC** (message authentication code) mixes in a secret key. **HMAC** (1996, Bellare, Canetti and Krawczyk) is the standard way to build one from a hash:

```python
import hmac, hashlib
tag = hmac.new(key, b"amount=100&to=ravi", hashlib.sha256).hexdigest()
ok = hmac.compare_digest(expected_tag, tag)     # constant-time comparison
```

Why not just `sha256(key + message)`? With SHA-256 that is vulnerable to a **length extension attack**: knowing the hash of `key + message`, an attacker can compute the hash of `key + message + extra` without the key. HMAC's nested design blocks this.

Why `compare_digest`? A normal `==` stops at the first different byte, so wrong guesses return slightly faster, and timing many tries can leak the tag byte by byte. That is a **timing side channel**. Webhooks from payment and code-hosting services are signed with HMAC and checked this way.

## 8. Storing passwords

Never store passwords in plain text or with plain SHA-256: a GPU tries billions of guesses a second, and identical passwords give identical hashes. A password hash needs:

- A **salt**: random bytes per user, stored next to the hash, so identical passwords look different and precomputed "rainbow tables" are useless.
- A **work factor**: deliberate slowness, ideally also memory-hungry so GPUs and custom chips gain less.

| Algorithm | Year | Notes |
|---|---|---|
| PBKDF2 | 2000 | Many iterations of HMAC; widely available, not memory-hard |
| bcrypt | 1999 | Slow by design; only uses the first 72 bytes of the password |
| scrypt | 2009 | Memory-hard; in Python's standard library |
| **Argon2id** | 2015 | Winner of the Password Hashing Competition; current first choice in OWASP guidance |

```python
# hashing_and_mac.py
salt = os.urandom(16)
dk = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32)
stored = f"scrypt${n}${r}${p}${salt.hex()}${dk.hex()}"   # keep parameters with the hash
```

In a real app, use `argon2-cffi` or your framework's built-in password hasher.

## 9. The maths of public-key crypto: modular arithmetic

Public-key crypto rests on **modular arithmetic**, "clock maths" (CS Core 1). `17 mod 5 = 2` because 17 = 3 x 5 + 2. On a 12-hour clock, 9 + 5 = 2.

Three facts you need:

- **Fast powers:** `pow(5, 117, 19)` computes 5^117 mod 19 by repeated squaring in about log2(117) steps, never building the giant number.
- **Modular inverse:** `d` is the inverse of `e` mod m if `e * d mod m = 1`. It exists when `gcd(e, m) = 1`, and the extended Euclidean algorithm finds it. In Python: `pow(e, -1, m)`.
- **One-way functions:** easy forwards, very hard backwards. Multiplying two 1024-bit primes is instant; factoring the product is beyond any known classical computer. Computing `g^a mod p` is fast; recovering `a` (the **discrete logarithm**) is very hard for large, well-chosen p.

## 10. RSA with tiny numbers

RSA's trapdoor: anyone can compute `m^e mod n`, but undoing it needs `d`, and finding `d` needs the factors of `n`.

1. Pick two primes: p = 61, q = 53.
2. n = p x q = 3233. This is public.
3. phi = (p - 1)(q - 1) = 3120. This is secret.
4. Pick e = 17 (shares no factor with 3120). Public.
5. d = inverse of 17 mod 3120 = 2753, because 17 x 2753 = 46801 = 15 x 3120 + 1. Private.

Encrypt m = 65: `65^17 mod 3233 = 2790`. Decrypt: `2790^2753 mod 3233 = 65`. It works because of Euler's theorem: raising to `e*d` is the same as raising to 1, modulo n.

```python
# toy_rsa.py (TEACHING ONLY)
def make_keys(p, q, e):
    n, phi = p * q, (p - 1) * (q - 1)
    d = pow(e, -1, phi)
    return (n, e), (n, d)

pub, priv = make_keys(61, 53, 17)       # (3233, 17), (3233, 2753)
c = pow(65, 17, 3233)                   # 2790
m = pow(c, 2753, 3233)                  # 65
```

The same file factors 3233 instantly and rebuilds the private key, so real RSA uses n of 2048 bits or more. **Textbook RSA** is also deterministic and malleable, so real systems add randomised padding: **OAEP** for encryption, **PSS** for signatures.

## 11. Diffie-Hellman with tiny numbers

Alice and Bob want a shared secret but every message they send is public.

1. Public: prime p = 23, base g = 5.
2. Alice picks secret a = 6 and sends A = 5^6 mod 23 = **8**.
3. Bob picks secret b = 15 and sends B = 5^15 mod 23 = **19**.
4. Alice computes B^a = 19^6 mod 23 = **2**. Bob computes A^b = 8^15 mod 23 = **2**.

Both get g^(ab) mod p. An eavesdropper sees 23, 5, 8 and 19, and would have to solve a discrete log to get the secret. Think of paint: mix a shared colour with your secret colour, swap mixtures, add your secret again, and both get the same colour nobody watching can unmix.

The gap: plain Diffie-Hellman doesn't say **who** you're talking to, so an attacker in the middle can run one exchange with each side. The fix is signing the exchange (sections 13 and 14).

## 12. Elliptic curves: the same idea, smaller keys

An **elliptic curve** is the set of points with `y^2 = x^3 + ax + b`. There is a rule for "adding" two points: draw a line through them, find where it hits the curve a third time, and reflect across the x-axis. Over a finite field (all arithmetic mod p) the points form a group, and:

- Computing `k * G` (adding G to itself k times) is fast with double-and-add.
- Recovering k from `k * G` (the elliptic-curve discrete log) is very hard.

Our toy curve is `y^2 = x^3 + 2x + 2 (mod 17)` with generator G = (5, 1). G has order 19: adding it to itself 19 times gives the "point at infinity", the group's zero.

```python
# toy_dh_and_ecc.py (TEACHING ONLY)
a, b = 3, 7                              # private scalars
QA, QB = scalar_mult(a, G), scalar_mult(b, G)
print(QA, QB)                            # (10, 6) (0, 6)  public
print(scalar_mult(a, QB), scalar_mult(b, QA))   # (6, 3) (6, 3)  shared
```

Neal Koblitz and Victor Miller independently proposed elliptic-curve cryptography in 1985. A 256-bit curve key gives roughly the security of 3072-bit RSA, so keys are far smaller and faster. Today's defaults are **X25519** (key exchange) and **Ed25519** (signatures), built on Daniel J. Bernstein's Curve25519, plus NIST's P-256.

## 13. Digital signatures

A signature is the reverse of encryption: only the private key can make it, anyone with the public key can check it.

```
sign:    signature = Sign(private_key, hash(message))
verify:  Verify(public_key, hash(message), signature) -> True or False
```

Signatures give integrity, authenticity and non-repudiation. They protect software updates, Git tags, app packages, signed JWT tokens and every TLS certificate.

```python
# real_crypto.py
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
sk = Ed25519PrivateKey.generate()
sig = sk.sign(b"release v1.2.0")
sk.public_key().verify(sig, b"release v1.2.0")    # passes; raises InvalidSignature if changed
```

ECDSA needs a fresh random number per signature. In 2010 researchers showed the PlayStation 3 reused one, which revealed Sony's private signing key. Ed25519 derives it deterministically.

## 14. Certificates and PKI

How does your browser know a public key really belongs to `yourbank.example`? A **certificate** (X.509) binds a name to a public key and is **signed by a Certificate Authority (CA)**.

```
Root CA (its certificate ships pre-installed in your OS or browser)
   signs -> Intermediate CA
               signs -> yourbank.example certificate (public key, names, validity dates)
```

Your browser checks every signature, that the chain ends at a trusted root, the name, the dates and revocation. This system of CAs, rules and audits is the **Public Key Infrastructure (PKI)**. Let's Encrypt, a free automated CA, made HTTPS normal for small sites from 2015 onward.

`mini_pki.py` builds a tiny CA and a server certificate on your machine and checks it: valid for `shop.example`, rejected for `evil.example`, rejected when checked against a different CA.

## 15. TLS: putting it all together

When you open an `https://` page (Lesson 10), TLS 1.3 does this in one round trip:

1. **ClientHello:** the browser sends supported ciphers and an ephemeral **X25519 public key** (section 12).
2. **ServerHello:** the server sends its own ephemeral key. Both now compute the same shared secret (Diffie-Hellman) and derive keys from it with **HKDF**, an HMAC-based key derivation function.
3. The server sends its **certificate** (section 14) and a **signature over the whole handshake so far**, proving it owns the certificate's private key and that nobody tampered with the hello messages.
4. Both send a **Finished** message, an HMAC over the transcript.
5. Application data now flows encrypted with **AES-GCM** or **ChaCha20-Poly1305** (section 5).

The Diffie-Hellman keys are thrown away after each connection, so stealing the server's long-term key later can't decrypt old recordings: **forward secrecy**, mandatory in TLS 1.3. `real_crypto.py` runs this pattern in miniature.

## 16. Random numbers

Every key, nonce and salt needs unpredictable randomness. Python's `random` module (Mersenne Twister) is fast and great for simulations, but after seeing enough outputs anyone can predict the rest, and the same seed gives the same "secrets". For anything secret use the operating system's generator: `secrets` or `os.urandom` in Python, `crypto.getRandomValues` in browsers.

```python
import secrets
token = secrets.token_urlsafe(32)        # password-reset links, API keys, session IDs
```

In 2008 a Debian bug cut OpenSSL's randomness so badly that only a few tens of thousands of keys were possible, and every affected key had to be replaced.

## 17. Post-quantum cryptography

In 1994 Peter Shor showed that a large enough **quantum computer** could factor numbers and solve discrete logs efficiently. That would break RSA, Diffie-Hellman and elliptic curves. Symmetric crypto is much less affected: Grover's algorithm only gives a square-root speed-up, so AES-256 and SHA-256 remain comfortable.

No quantum computer can do this today, but traffic recorded now could be decrypted later ("**harvest now, decrypt later**"). NIST ran an open competition from 2016 and in **August 2024** published three standards:

| Standard | Name | Type | Based on |
|---|---|---|---|
| **FIPS 203** | **ML-KEM** | Key encapsulation (replaces key exchange) | CRYSTALS-Kyber, lattice problems ("module learning with errors") |
| **FIPS 204** | **ML-DSA** | Signatures | CRYSTALS-Dilithium, lattices |
| **FIPS 205** | **SLH-DSA** | Signatures | SPHINCS+, only hash functions; slower and bigger, but very conservative |

The lattice idea, roughly: solving linear equations is easy, but add small random errors to each equation and recovering the secret becomes very hard, even for quantum computers as far as anyone knows. The cost is bigger keys: an ML-KEM-768 public key is about 1.2 KB, against 32 bytes for X25519. Since 2024 major browsers and services have started rolling out **hybrid** key exchange that combines X25519 with ML-KEM, so the connection stays safe as long as either one holds.

## 18. Never roll your own crypto in production

Every toy here works and every one is insecure. Real crypto fails through details a test can't see: timing leaks, nonce reuse, padding checks, weak randomness, missing authentication. Experts get these wrong too, which is why designs face years of public attack before anyone trusts them.

Rules for working engineers:

1. **Use a well-reviewed library at its highest level.** Python: `cryptography` (Fernet or AESGCM, Ed25519, X25519) and `argon2-cffi`. Elsewhere: libsodium or your language's standard crypto library.
2. **Use TLS for data in transit.** Don't invent a protocol.
3. **Encrypt with AEAD only.** No ECB, no unauthenticated CBC.
4. **Keys live in a key manager** (cloud KMS, HashiCorp Vault, an HSM), never in Git. Rotate them.
5. **Prefer boring defaults:** AES-256-GCM or ChaCha20-Poly1305, SHA-256, Ed25519, X25519, Argon2id, TLS 1.3.

```python
from cryptography.fernet import Fernet
f = Fernet(Fernet.generate_key())        # AES + HMAC, versioned and timestamped
f.decrypt(f.encrypt(b"api settings"))
```

## 19. How AI is changing it

- **Writing crypto code:** AI assistants write crypto snippets fast but repeat old mistakes from their training data: ECB, fixed IVs, MD5 for passwords, `random` for tokens. Review every generated crypto line against section 18.
- **Finding bugs:** AI tools help audit code, write fuzzers and spot misuse such as nonce reuse or `==` on secrets.
- **Side channels:** deep learning is a well-studied way to pull keys out of a chip's power traces, pushing hardware toward stronger countermeasures.
- **Protecting AI itself:** model weights and prompts are valuable data, so confidential computing and signed model files are active areas.

---

## Build along

All files are in [code/cs-core/C10-crypto/](../../../code/cs-core/C10-crypto/README.md). Every one runs offline.

```bash
cd code/cs-core/C10-crypto
python3 -m venv /tmp/c10venv && source /tmp/c10venv/bin/activate
pip install cryptography pytest
python3 toy_rsa.py              # any file runs alone; the README lists all eight
python3 -m pytest -q            # 20 tests
```

## Key terms

- **Plaintext / ciphertext / key / cipher**
- **Symmetric / asymmetric (public-key) / hybrid encryption**
- **One-time pad**: random key as long as the message, used once
- **Block cipher / mode of operation / ECB / CBC / CTR / GCM / nonce / IV**
- **AEAD**: encryption plus integrity in one step
- **Hash / digest / preimage / collision / avalanche effect / birthday bound**
- **MAC / HMAC / length extension / timing side channel**
- **Salt / work factor / Argon2id / bcrypt / scrypt**
- **Modular inverse / discrete logarithm / RSA / OAEP / PSS / Diffie-Hellman / ECC / X25519 / Ed25519**
- **Digital signature / certificate / CA / PKI / chain of trust**
- **TLS handshake / HKDF / forward secrecy**
- **Post-quantum / ML-KEM / ML-DSA / SLH-DSA / harvest now, decrypt later**

## Check yourself

1. Why does ECB leak information even though AES itself is secure, and what does GCM add that CBC does not?
2. Using p = 61, q = 53, e = 17, explain where d = 2753 comes from and why an attacker who can factor n can find it.
3. Your teammate stores passwords as `sha256(password)`. List two attacks this allows and what you would replace it with.
4. In a TLS 1.3 handshake, which step stops a man-in-the-middle, and which property means a key stolen next year can't decrypt today's traffic?

## Try this next

1. Write a Vigenere cipher (a Caesar shift that changes with each keyword letter), then break a long sample by finding the key length from repeated patterns.
2. In `block_modes.py`, encrypt two different messages with AES-GCM using the **same** nonce, then XOR the two ciphertexts and compare with the XOR of the plaintexts.
3. Build a tiny "signed config" tool: sign a JSON file with Ed25519, store the signature next to it, and refuse to load the config if one byte changes.

## Go deeper (MTech / PhD level)

- **"Introduction to Modern Cryptography"** by Jonathan Katz and Yehuda Lindell: formal security definitions and proofs, the standard graduate textbook.
- **"A Graduate Course in Applied Cryptography"** by Dan Boneh and Victor Shoup: rigorous and practical, from block ciphers to lattices.
- **"New Directions in Cryptography"** by Whitfield Diffie and Martin Hellman (1976): the paper that started public-key cryptography.
- **RFC 8446, the TLS 1.3 specification**: https://www.rfc-editor.org/rfc/rfc8446 , the exact handshake and key schedule.
- **NIST FIPS 203, 204 and 205** (2024): the official ML-KEM, ML-DSA and SLH-DSA specifications.

**Back to:** [README](../../reference/contents.md)
