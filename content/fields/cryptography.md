---
name: "Cryptography"
floor: security
languages: [python, rust, c, haskell]
books: [C10, T14]
order: 55
---

Keeping messages secret, and proving who sent them.

## What it is

Cryptography uses maths problems that are easy one way and very hard to undo. It protects your bank app, your messages and your passwords. The first rule is never to invent your own for real use: choose well-tested libraries.

> **Real-life example:** The padlock beside a web address means the page was protected on its way to you.

## The main ideas

- **Hash:** a fingerprint of data
- **Symmetric key:** one shared secret
- **Public key:** a lock anyone can close and only you can open
- **Signature:** proof of who wrote it
- **Post-quantum:** methods meant to survive quantum computers

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Caesar cipher for fun
2. Hashes
3. Public keys
4. Signatures
5. Use a proper library

**Build this first:** Sign a file, change one letter and watch the check fail.

### Level 2: Confident

- Use a library for encryption and signatures
- Explain a certificate
- Break toy ciphers

### Level 3: Advanced

- Elliptic curves
- Protocols such as TLS
- Side channels and constant-time code

### Level 4: Master's level

- Security proofs
- Zero-knowledge proofs
- Post-quantum schemes

**A master's-size project:** Implement a scheme for learning only, attack its timing and measure the leak.

## Learn it, level by level

**1. Beginner.** Cryptography keeps data secret (**encryption**), proves it was not changed (**hashes** and **MACs**) and proves who sent it (**signatures**). The golden rule: use well-tested libraries, never your own designs.

**2. Confident.** **Symmetric** encryption (AES) uses one shared key and is fast. **Public-key** crypto (RSA, elliptic curves) lets strangers agree a key and sign. A **hash** is a fixed-size fingerprint; changing one letter changes it completely. Passwords need slow, salted hashes.

**3. Advanced.** Advanced topics: how TLS combines all of these, authenticated encryption (AES-GCM, ChaCha20-Poly1305), key management, side-channel attacks and constant-time code, and the move to post-quantum schemes.

**4. Master's level.** Master's level: security definitions and proofs, zero-knowledge proofs, secure multi-party computation, homomorphic encryption, and post-quantum cryptography (see the Post-quantum cryptography field and T14).

## See it in code

```python
import hashlib, hmac, secrets

msg = b"Pay Ravi Rs 500"
print("SHA-256:", hashlib.sha256(msg).hexdigest()[:32], "...")
print("one letter changed:", hashlib.sha256(b"Pay Ravi Rs 900").hexdigest()[:32], "...")

key = secrets.token_bytes(32)                       # a shared secret key
tag = hmac.new(key, msg, hashlib.sha256).digest()   # proves the message was not changed
tampered = b"Pay Ravi Rs 5000"
print("original verifies:", hmac.compare_digest(tag, hmac.new(key, msg, hashlib.sha256).digest()))
print("tampered verifies:", hmac.compare_digest(tag, hmac.new(key, tampered, hashlib.sha256).digest()))

salt = secrets.token_bytes(16)
stored = hashlib.scrypt(b"my password", salt=salt, n=2**14, r=8, p=1)
print("password check:", hmac.compare_digest(stored, hashlib.scrypt(b"my password", salt=salt, n=2**14, r=8, p=1)))
```

**What you should see:** Two completely different fingerprints for a one-character change, a message tag that catches tampering, and a slow salted password hash that still checks correctly.

```text
SHA-256: 71a8087e15d8efd1672b9ee828226cab ...
one letter changed: 82ce2d2e5b855070ba43e41e72c992fb ...
original verifies: True
tampered verifies: False
password check: True
```

## Tools you will meet

- OpenSSL
- libsodium
- CyberChef
- CryptoHack

## Where it can lead

- Cryptographer
- Security engineer
- Protocol designer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [New directions in cryptography](https://doi.org/10.1109/tit.1976.1055638) (Diffie and others, 1976). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [A method for obtaining digital signatures and public-key cryptosystems](https://doi.org/10.1145/359340.359342) (Rivest and others, 1978). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [The Knowledge Complexity of Interactive Proof Systems](https://doi.org/10.1137/0218012) (Goldwasser and others, 1989). Paper. Read it with a question in mind: what has changed since it was published?
4. *Introduction to Modern Cryptography* (Katz and Lindell, first published 2007). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
