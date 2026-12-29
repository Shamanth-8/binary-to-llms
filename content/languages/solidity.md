---
name: "Solidity"
year: 2015
by: "Gavin Wood, Christian Reitwiessner and the Ethereum team"
shelf: "Chips, graphics and special jobs"
typing: "static"
runs: "bytecode on the Ethereum virtual machine"
files: ".sol"
books: [C10]
order: 64
---

Programs that live on a blockchain and hold money.

## What it is

A Solidity program is called a smart contract. Once published, it runs exactly as written on many computers at once, and it usually cannot be changed. That makes mistakes very expensive.

> **Real-life example:** Some digital tokens and online auctions are run by a Solidity contract instead of a company.

## A first taste

```text
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PiggyBank {
    address public owner = msg.sender;

    receive() external payable {}

    function withdraw() external {
        require(msg.sender == owner, "Only the owner");
        (bool sent, ) = payable(owner).call{value: address(this).balance}("");
        require(sent, "Payment failed");
    }
}
```

To try it: try it in the Remix editor in your browser.

## Good at

- Blockchain apps
- Rules anyone can inspect
- Free test networks to practise on

## Watch out for

- Bugs have lost people large sums
- Every step costs a fee

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A piggy bank contract on a test network. Never practise with real money.

### Level 2: Confident

- State, functions and events
- Test with a local chain
- Handle tokens

### Level 3: Advanced

- Known attacks and safe patterns
- Lower the running cost
- Upgrades

### Level 4: Master's level

- Formal checks
- Economic attacks
- Contract analysis tools

**A master's-size project:** Run three analysis tools on a public set of contracts with known bugs and compare what they find.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Making Smart Contracts Smarter](https://doi.org/10.1145/2976749.2978309) (Luu and others, 2016). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Solidity documentation](https://docs.soliditylang.org/) (Solidity team). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
