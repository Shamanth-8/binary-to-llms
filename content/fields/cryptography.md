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
