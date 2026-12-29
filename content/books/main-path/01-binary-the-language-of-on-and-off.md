# Lesson M1: Binary, the language of on and off

**Era:** ideas from 1679 to 1948 · **Time to read:** about 20 minutes

## What you'll learn

- Why computers use only two symbols, 0 and 1
- How to count in binary and convert to normal numbers
- What bits and bytes are
- How letters, colours, sound and pictures all become numbers

---

## 1. Start with a light switch

A light switch has two states: **off** or **on**. Nothing in between.

Now imagine eight switches in a row. Each one can be off or on, so together they can make 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = **256** different patterns. If we agree that each pattern means something (a number, a letter, a colour), those eight switches can store information.

That is the whole secret of a computer. Inside the chip there are billions of tiny electronic switches called **transistors**. Each one is either letting electricity through or not. We write "not" as **0** and "yes" as **1**.

### Why two states and not ten?

People count in tens because we have ten fingers. Machines could use ten voltage levels, and a few early machines tried (ENIAC, finished in 1945, worked in decimal). But two states win for practical reasons:

- **Reliability.** Telling "high voltage" from "low voltage" is easy, even if the wire is noisy or warm. Telling ten levels apart is hard and error prone.
- **Simple parts.** A switch that is only on or off is cheap and tiny to build.
- **Clean maths.** Logic (true or false) maps directly onto two states, as you'll see in Lesson 2.

## 2. A short history

| Year | Who | What |
|---|---|---|
| 1679 (published 1703) | Gottfried Leibniz | Wrote down a full system of binary arithmetic |
| 1854 | George Boole | Showed logic (AND, OR, NOT) can be done with algebra on true/false values |
| 1937 | Claude Shannon | Master's thesis showing electrical switch circuits can carry out Boole's logic. This is the bridge from maths to machines |
| 1948 | Claude Shannon | "A Mathematical Theory of Communication": defined information in **bits** and founded information theory |

The word **bit** is short for "binary digit". Shannon's 1948 paper credits his colleague John Tukey with the word.

## 3. Counting in binary

In our normal **decimal** (base 10) system each position is worth ten times the one to its right:

```
  3     4     7
 100s  10s   1s     → 3×100 + 4×10 + 7×1 = 347
```

In **binary** (base 2) each position is worth **two** times the one to its right:

```
  1    0    1    1
  8s   4s   2s   1s   → 1×8 + 0×4 + 1×2 + 1×1 = 11
```

So binary `1011` means eleven.

Counting from zero:

| Decimal | Binary |
|---|---|
| 0 | 0 |
| 1 | 1 |
| 2 | 10 |
| 3 | 11 |
| 4 | 100 |
| 5 | 101 |
| 6 | 110 |
| 7 | 111 |
| 8 | 1000 |

Notice the pattern: when a column is "full" (1), it rolls over to 0 and carries 1 to the left, exactly like 9 rolling over to 10 in decimal.

### Converting decimal to binary

Keep dividing by 2 and write down the remainders, then read them bottom to top.

```
13 ÷ 2 = 6 remainder 1
 6 ÷ 2 = 3 remainder 0
 3 ÷ 2 = 1 remainder 1
 1 ÷ 2 = 0 remainder 1
Read upward: 1101  → 13 in binary
```

### Try it in Python

```python
bin(13)          # '0b1101'
int("1101", 2)   # 13
```

## 4. Bits, bytes and bigger units

- **Bit**: one 0 or 1.
- **Byte**: 8 bits. Can hold 256 values (0 to 255). The 8-bit byte became the standard with IBM's System/360 in 1964.
- **Kilobyte (KB)**: about a thousand bytes. **Megabyte (MB)**: about a million. **Gigabyte (GB)**: about a billion. **Terabyte (TB)**: about a trillion.

(Strictly, 1 KB = 1000 bytes and 1 KiB, "kibibyte", = 1024 bytes. Many programs still say KB when they mean 1024. Don't worry about this yet.)

A useful rule: **n bits can represent 2ⁿ different values.** 8 bits → 256. 16 bits → 65,536. 32 bits → about 4.3 billion. 64 bits → about 18 quintillion.

## 5. Hexadecimal: binary's shorthand

Long strings of 0s and 1s are painful to read. Programmers group bits into fours and write each group as one **hexadecimal** (base 16) digit: 0–9 then A–F.

| Binary | Hex | Decimal |
|---|---|---|
| 0000 | 0 | 0 |
| 1001 | 9 | 9 |
| 1010 | A | 10 |
| 1111 | F | 15 |

So the byte `1111 1111` is `FF` in hex (255). You'll see hex in colour codes (`#FF0000` is pure red), memory addresses and error messages.

## 6. Everything is numbers

A computer only stores bit patterns. Meaning comes from an agreed **encoding**.

### Text

- **ASCII** (1963) gave each English letter, digit and symbol a number from 0 to 127. Capital `A` is 65, which is `01000001`.
- ASCII had no room for Kannada, Hindi, Chinese or emoji. **Unicode** (first version 1991) gives a number, called a **code point**, to over 150,000 characters across the world's scripts. Kannada `ಕ` is code point U+0C95.
- **UTF-8** (1992) is the most common way to store Unicode as bytes. English letters take 1 byte, most other scripts take 2–3, emoji take 4. Nearly every web page today is UTF-8.

```python
ord("A")          # 65
"ಕ".encode("utf-8")  # b'\xe0\xb2\x95'  (3 bytes)
```

### Numbers with signs and decimals

- Negative whole numbers use a trick called **two's complement**, which lets the same adding circuit handle positives and negatives.
- Numbers with decimal points use **floating point** (standard IEEE 754, 1985). It stores a number like scientific notation: a sign, digits and an exponent. This is why `0.1 + 0.2` gives `0.30000000000000004` in Python: 0.1 can't be stored exactly in binary, just as 1/3 can't be written exactly in decimal.

### Images

A picture is a grid of **pixels**. Each pixel is usually three numbers: how much **R**ed, **G**reen and **B**lue, each 0–255 (one byte each). A 1920×1080 photo is about 2 million pixels × 3 bytes ≈ 6 MB before compression. Formats like JPEG and PNG shrink this.

### Sound

Sound is a wave. A microphone measures the wave's height many times per second (CD audio takes 44,100 samples a second) and stores each measurement as a number.

### Programs

Even the instructions a computer follows are bit patterns. That idea, "programs are just data stored in memory", is the subject of Lessons 2 and 3.

## 7. Why this matters for AI

A large language model never sees "words". It sees numbers: text is split into **tokens**, each token gets an ID, each ID becomes a list of floating-point numbers. Everything you'll learn about LLMs in Lesson 17 sits on top of the binary ideas in this lesson.

---

## Key terms

- **Binary**: base-2 number system using only 0 and 1
- **Bit**: one binary digit
- **Byte**: 8 bits
- **Hexadecimal**: base-16 shorthand for binary
- **Encoding**: an agreed rule for turning information into numbers (ASCII, UTF-8, RGB)
- **Floating point**: the standard way computers store decimal numbers, with small rounding errors

## Check yourself

1. What is binary `10110` in decimal? *(Answer: 16 + 4 + 2 = 22)*
2. How many different values can 10 bits store? *(Answer: 2¹⁰ = 1024)*
3. Why does `0.1 + 0.2 != 0.3` in most languages?
4. What problem did Unicode solve that ASCII couldn't?

**Next:** [Lesson 2: From switches to a thinking machine](02-logic-gates-and-the-cpu.md)
