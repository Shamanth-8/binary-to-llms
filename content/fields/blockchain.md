---
name: "Blockchain and Web3"
floor: frontier
languages: [solidity, rust, go, javascript]
books: [C10, C9]
order: 69
---

A shared record book that no single person controls.

## What it is

Many computers keep the same list of transactions and agree on each new page. Changing an old page would mean redoing everything after it. That suits some problems, but an ordinary database is simpler and faster for most. Scams are common, so learn on test networks.

> **Real-life example:** A village notebook where everyone keeps a copy, so nobody can quietly change last week's page.

## The main ideas

- **Block:** a page of transactions
- **Hash link:** ties each page to the last
- **Consensus:** how everyone agrees
- **Smart contract:** a program on the chain
- **Wallet:** your keys, not your coins

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Build a toy chain in Python
2. Learn about keys
3. Write a small contract
4. Attack it in a lab
5. Read about past failures

**Build this first:** A blockchain in a hundred lines of Python that notices tampering.

### Level 2: Confident

- Verify a chain of hashes
- Write and test a contract
- Explain what a wallet holds

### Level 3: Advanced

- Consensus protocols
- Audit contracts
- Layer-two systems

### Level 4: Master's level

- Game theory of incentives
- Zero-knowledge rollups
- Formal checks of contracts

**A master's-size project:** Measure one claimed benefit of a blockchain against an ordinary database for the same job.

## Learn it, level by level

**1. Beginner.** A blockchain is a shared record (a ledger) that many computers keep together, where each block of entries is linked to the previous one by a hash. Changing an old entry breaks every link after it, so tampering is easy to spot.

**2. Confident.** Learn hashes, digital signatures, and **consensus**: how strangers agree on the next block (proof of work, proof of stake). **Smart contracts** are programs stored on the chain. Know the risks: scams, bugs that cannot be patched and price swings.

**3. Advanced.** Advanced work: smart contract security, scaling (layer 2), token standards, and when a normal database is the better choice (often).

**4. Master's level.** Master's level: consensus protocol theory, zero-knowledge proofs, cryptoeconomics, and the quantum threat to blockchain signatures (see T14).

## See it in code

```python
import hashlib, json

def block_hash(block):
    return hashlib.sha256(json.dumps(block, sort_keys=True).encode()).hexdigest()

chain = [{"index": 0, "data": "genesis", "prev": "0" * 64}]
for i, entry in enumerate(["Asha pays Ravi 50", "Ravi pays Meera 20"], 1):
    chain.append({"index": i, "data": entry, "prev": block_hash(chain[-1])})

def valid(chain):
    return all(chain[i]["prev"] == block_hash(chain[i - 1]) for i in range(1, len(chain)))

print("chain valid:", valid(chain))
chain[1]["data"] = "Asha pays Ravi 5000"            # tamper with history
print("after tampering, chain valid:", valid(chain))
```

**What you should see:** The chain checks out, then one edited entry breaks the link to the next block and the whole chain fails validation. Real blockchains add signatures and consensus on top.

```text
chain valid: True
after tampering, chain valid: False
```

## Tools you will meet

- Remix
- Hardhat
- Foundry
- A test network

## Where it can lead

- Blockchain developer
- Smart contract auditor
- Protocol engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. *Bitcoin: A Peer-to-Peer Electronic Cash System* (Nakamoto, first published 2008). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
2. [Majority Is Not Enough: Bitcoin Mining Is Vulnerable](https://arxiv.org/abs/1311.0243) (Eyal and others, 2014). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
3. [The Byzantine Generals Problem](https://doi.org/10.1145/357172.357176) (Lamport and others, 1982). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
