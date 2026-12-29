---
name: "Ada"
year: 1980
by: "Jean Ichbiah's team, for the US Department of Defense"
shelf: "Close to the machine"
typing: "static, very strong"
runs: "compiled to machine code"
files: ".adb, .ads"
books: [C4]
order: 8
---

Built for software where a mistake could cost lives.

## What it is

In the 1970s the US military was using hundreds of languages and asked for one safe standard. Ada checks types and number ranges very strictly, so a height can never be mixed up with a speed. It is named after Ada Lovelace. A smaller version called SPARK allows mathematical proof that code is correct.

> **Real-life example:** Aircraft, railway signalling and satellites use Ada for their safety-critical systems.

## A first taste

```ada
with Ada.Text_IO; use Ada.Text_IO;

procedure Hello is
   type Shelf_Count is range 0 .. 100;
   Books : constant Shelf_Count := 42;
begin
   Put_Line ("Hello, library!" & Shelf_Count'Image (Books));
end Hello;
```

To run it:

```bash
gnatmake hello.adb && ./hello
```

## Good at

- Extremely strict checking
- Built-in support for tasks that run at once
- Very long-lived software

## Watch out for

- Wordy
- Few jobs outside aerospace, rail and defence

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A traffic-light controller that can never show green in both directions.

### Level 2: Confident

- Strong types and ranges
- Packages
- Handle exceptions

### Level 3: Advanced

- Tasks and protected objects
- Contracts
- Real-time profiles

### Level 4: Master's level

- Prove code with SPARK
- Safety standards
- Schedulability

**A master's-size project:** Prove that a small controller written in SPARK can never crash at run time.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Ada: the project](https://doi.org/10.1145/154766.155376) (Whitaker, 1993). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Ada reference and learning site](https://learn.adacore.com/) (AdaCore). Official or free guide. Read its contents page first, then keep it open while you work.
3. [Scheduling Algorithms for Multiprogramming in a Hard-Real-Time Environment](https://doi.org/10.1145/321738.321743) (Liu and others, 1973). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
