# Lesson M1: Binary, the language of on and off

**Era:** ideas from 1679 to 1950 · **Time to read:** about 40 minutes

## What you'll learn

- Why computers use only two symbols, 0 and 1
- How to count in binary and convert to normal numbers
- What bits and bytes are
- How letters, colours, sound and pictures all become numbers
- How negative numbers and decimals are really stored, and why that causes bugs
- How information is measured, and how codes detect and fix errors

---

> **Level 1: Beginner.** Sections 1 to 3. You know why computers use two states and can count and convert in binary.

## 1. Start with a light switch

A light switch has two states: **off** or **on**. Nothing in between.

> **Real-life example:** A QR code on a shop counter is nothing but a grid of dark and light squares, each one a bit. Your UPI app reads the pattern and turns it back into the shop's payment details.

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

> **Real-life example:** Every phone call, video stream and file download today is measured in bits per second, the unit Shannon defined in 1948.

The word **bit** is short for "binary digit". Shannon's 1948 paper credits his colleague John Tukey with the word.

## 3. Counting in binary

In our normal **decimal** (base 10) system each position is worth ten times the one to its right:

> **Real-life example:** Network engineers work out which devices share a network by writing IP addresses in binary. The "/24" in 192.168.1.0/24 means the first 24 bits are the same for every device on that network.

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

### Worked example: adding in binary

Binary addition follows the same carry rule as decimal: 0 + 0 = 0, 0 + 1 = 1, and 1 + 1 = 10 (write 0, carry 1).

```
   0110    (6)
 + 0111    (7)
 ------
   1101    (13)
```

From the right: 0 + 1 = 1; 1 + 1 = 10, write 0 carry 1; 1 + 1 + 1 = 11, write 1 carry 1; 0 + 0 + 1 = 1. This is exactly what the adder circuit in Lesson 2 does with logic gates.

The steps of the divide-by-two method as a flow:

```mermaid
flowchart TD
    A[Start with the number n] --> B[Divide n by 2]
    B --> C[Write down the remainder, 0 or 1]
    C --> D{Is the quotient 0?}
    D -- no --> E[n becomes the quotient] --> B
    D -- yes --> F[Read the remainders from last to first]
```

**Try it yourself.** Convert 25 to binary, then add binary 1011 + 0101. *(Answer: 25 is 11001; 1011 + 0101 = 10000, which is 11 + 5 = 16.)*

> **Level 2: Confident.** Sections 4 and 5. You can reason about sizes in bits and bytes and read hexadecimal.

## 4. Bits, bytes and bigger units

- **Bit**: one 0 or 1.
- **Byte**: 8 bits. Can hold 256 values (0 to 255). The 8-bit byte became the standard with IBM's System/360 in 1964.
- **Kilobyte (KB)**: about a thousand bytes. **Megabyte (MB)**: about a million. **Gigabyte (GB)**: about a billion. **Terabyte (TB)**: about a trillion.

> **Real-life example:** A phone advertised with "128 GB" storage shows about 119 in its settings, because the box counts in billions of bytes and many phones count in units of 1,024 × 1,024 × 1,024 bytes.

(Strictly, 1 KB = 1000 bytes and 1 KiB, "kibibyte", = 1024 bytes. Many programs still say KB when they mean 1024. Don't worry about this yet.)

A useful rule: **n bits can represent 2ⁿ different values.** 8 bits → 256. 16 bits → 65,536. 32 bits → about 4.3 billion. 64 bits → about 18 quintillion.

**Worked example.** The old internet addresses (IPv4) are 32 bits, so there can be at most 2³² ≈ 4.3 billion of them, fewer than the number of people online today. That shortage is why IPv6 uses 128-bit addresses.

**Try it yourself.** How many bits do you need to give every one of 1,000 students a different ID number? *(Answer: 10, because 2⁹ = 512 is too few and 2¹⁰ = 1,024 is enough.)*

## 5. Hexadecimal: binary's shorthand

Long strings of 0s and 1s are painful to read. Programmers group bits into fours and write each group as one **hexadecimal** (base 16) digit: 0–9 then A–F.

> **Real-life example:** Web designers pick colours as hex codes. Swiggy-style orange might be written #FC8019: FC is the red byte (252), 80 the green (128) and 19 the blue (25).

| Binary | Hex | Decimal |
|---|---|---|
| 0000 | 0 | 0 |
| 1001 | 9 | 9 |
| 1010 | A | 10 |
| 1111 | F | 15 |

So the byte `1111 1111` is `FF` in hex (255). You'll see hex in colour codes (`#FF0000` is pure red), memory addresses and error messages.

**Worked example.** Turn the hex colour `#2E8B57` into red, green and blue values: `2E` is 2 × 16 + 14 = 46, `8B` is 8 × 16 + 11 = 139, and `57` is 5 × 16 + 7 = 87. So the colour is red 46, green 139, blue 87, a sea green.

**Try it yourself.** What is hex `1F` in decimal and in binary? *(Answer: 31, which is 0001 1111.)*

> **Level 3: Advanced.** Sections 6 and 7. You know how text, signed numbers, decimals, pictures and sound are encoded, and why AI depends on it.

## 6. Everything is numbers

A computer only stores bit patterns. Meaning comes from an agreed **encoding**.

> **Real-life example:** When an email shows strange symbols like "Ã©" instead of "é", the bytes were written in UTF-8 but read with a different encoding. Same bits, wrong agreement.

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

#### See it in code

```python
def twos_complement(n, bits=8):
    return format(n & (2 ** bits - 1), f"0{bits}b")

for n in (5, -5, 127, -128):
    print(f"{n:5} as 8 bits: {twos_complement(n)}")

import struct
bits = struct.unpack(">I", struct.pack(">f", 0.1))[0]
print("0.1 as a 32-bit float:", format(bits, "032b"))
print("what is actually stored:", f"{struct.unpack('>f', struct.pack('>f', 0.1))[0]:.12f}")
```

**What you should see:** -5 written as 11111011, starting with 1 as every negative number does in two's complement, the largest and smallest 8-bit values, and the bits of 0.1, which is stored as a value very slightly above 0.1.

```text
    5 as 8 bits: 00000101
   -5 as 8 bits: 11111011
  127 as 8 bits: 01111111
 -128 as 8 bits: 10000000
0.1 as a 32-bit float: 00111101110011001100110011001101
what is actually stored: 0.100000001490
```

**Try it yourself.** In 8-bit two's complement, what is `11111111`? *(Answer: -1. Flip the bits to get 00000000, add 1 to get 1, so it is minus 1.)*

### Images

A picture is a grid of **pixels**. Each pixel is usually three numbers: how much **R**ed, **G**reen and **B**lue, each 0–255 (one byte each). A 1920×1080 photo is about 2 million pixels × 3 bytes ≈ 6 MB before compression. Formats like JPEG and PNG shrink this.

### Sound

Sound is a wave. A microphone measures the wave's height many times per second (CD audio takes 44,100 samples a second) and stores each measurement as a number.

### Programs

Even the instructions a computer follows are bit patterns. That idea, "programs are just data stored in memory", is the subject of Lessons 2 and 3.

## 7. Why this matters for AI

A large language model never sees "words". It sees numbers: text is split into **tokens**, each token gets an ID, each ID becomes a list of floating-point numbers. Everything you'll learn about LLMs in Lesson 17 sits on top of the binary ideas in this lesson.

> **Real-life example:** AI models are often shrunk to run on phones by storing each number in 8 or even 4 bits instead of 32, which cuts memory by four to eight times at a small cost in accuracy.

> **Level 4: Master's and PhD level.** Section 8. You can measure information in bits and see how extra bits detect and correct errors.

## 8. Measuring information and correcting errors

> **Real-life example:** A scratched CD still plays and a QR code with a sticker over one corner still scans, because both add carefully designed extra bits that let the reader rebuild what was lost.

Shannon's 1948 paper did more than name the bit. It defined how much information a source produces. If an outcome has probability p, learning it gives log₂(1/p) bits of information, and the average over all outcomes is the **entropy**, H = Σ p log₂(1/p). A fair coin gives exactly 1 bit per toss; a coin that lands heads 99% of the time gives only about 0.08 bits, because it is so predictable. Entropy is the hard limit on how far data can be **compressed** without losing anything.

Shannon also proved that every noisy channel has a **capacity**: below that rate, clever coding can make errors as rare as you like. In 1950 his Bell Labs colleague Richard Hamming published the first practical **error-correcting codes**. The Hamming(7,4) code stores 4 data bits in 7, adding 3 **parity bits**, each checking a different group of positions. If any single bit flips, the three checks together point to exactly which one, so it can be flipped back.

How a Hamming(7,4) code finds and fixes a flipped bit:

```mermaid
flowchart LR
    D[4 data bits] --> E[Add 3 parity bits: 7 bits sent]
    E --> N[Noise flips one bit]
    N --> C[Receiver recomputes the 3 checks]
    C --> S{All checks pass?}
    S -- yes --> OK[Keep the data]
    S -- no --> F[The failed checks spell the position: flip it back]
```

```python
import math

def entropy(ps):
    return sum(p * math.log2(1 / p) for p in ps if p > 0)

print(f"fair coin {entropy([0.5, 0.5]):.3f} bits, 99/1 coin {entropy([0.99, 0.01]):.3f} bits")
text = "abracadabra"
freq = [text.count(c) / len(text) for c in set(text)]
print(f"'{text}': {entropy(freq):.3f} bits per letter, so at least {math.ceil(entropy(freq) * len(text))} bits in total")

def encode(d):                       # Hamming(7,4): positions 1..7, parity at 1, 2, 4
    c = [0] * 8
    c[3], c[5], c[6], c[7] = d
    c[1] = c[3] ^ c[5] ^ c[7]
    c[2] = c[3] ^ c[6] ^ c[7]
    c[4] = c[5] ^ c[6] ^ c[7]
    return c[1:]

def fix(r):
    c = [0] + r
    s = (c[1] ^ c[3] ^ c[5] ^ c[7]) + 2 * (c[2] ^ c[3] ^ c[6] ^ c[7]) + 4 * (c[4] ^ c[5] ^ c[6] ^ c[7])
    if s:
        c[s] ^= 1
    return s, [c[3], c[5], c[6], c[7]]

sent = encode([1, 0, 1, 1])
got = sent[:]; got[4] ^= 1             # noise flips position 5
print("sent", sent, "received", got, "-> error at position and data:", fix(got))
```

**What you should see:** 1 bit for a fair coin and about 0.08 for a very biased one, the entropy of "abracadabra" (about 2.04 bits per letter, so at least 23 bits for the word instead of 88 in ASCII), and the Hamming code finding the flipped bit at position 5 and returning the original data 1011.

```text
fair coin 1.000 bits, 99/1 coin 0.081 bits
'abracadabra': 2.040 bits per letter, so at least 23 bits in total
sent [0, 1, 1, 0, 0, 1, 1] received [0, 1, 1, 0, 1, 1, 1] -> error at position and data: (5, [1, 0, 1, 1])
```

**Try it yourself.** Why can Hamming(7,4) fix one flipped bit but not two? *(Answer: with two flips the three checks spell the position of a third bit, so the decoder "fixes" the wrong one. Codes that correct more errors need more parity bits, such as the Reed-Solomon codes in QR codes and CDs.)*

**Research questions.** How close do modern codes such as LDPC and polar codes, used in Wi-Fi and 5G, come to Shannon's capacity limit? How few bits per number can large AI models use before their accuracy breaks down, and why?

---

## Key terms

- **Binary**: base-2 number system using only 0 and 1
- **Bit**: one binary digit
- **Byte**: 8 bits
- **Hexadecimal**: base-16 shorthand for binary
- **Encoding**: an agreed rule for turning information into numbers (ASCII, UTF-8, RGB)
- **Floating point**: the standard way computers store decimal numbers, with small rounding errors
- **Two's complement**: the standard way to store negative whole numbers, so one adder handles both signs
- **Entropy**: the average information in an outcome, in bits; the limit on lossless compression
- **Parity bit / error-correcting code**: extra bits that let a reader detect, or fix, flipped bits

## Check yourself

1. What is binary `10110` in decimal? *(Answer: 16 + 4 + 2 = 22)*
2. How many different values can 10 bits store? *(Answer: 2¹⁰ = 1024)*
3. Why does `0.1 + 0.2 != 0.3` in most languages?
4. What problem did Unicode solve that ASCII couldn't?
5. What is the hex colour `#00FF00`? *(Answer: no red, full green, no blue: pure green.)*
6. Why does a predictable message carry less information than a surprising one? *(Answer: entropy counts log₂(1/p) bits per outcome, so likely outcomes, with p near 1, add almost nothing.)*

## Try this next

- Write a Python function that converts any whole number to binary using the divide-by-two method, without `bin()`, and test it against `bin()` for 0 to 1,000.
- Open any image in Python with the Pillow library and print the red, green and blue values of its top-left pixel.
- Save a text file containing Kannada or Hindi and one with only English letters, and compare their sizes in bytes.

## Go deeper (MTech / PhD level)

- Claude Shannon, "A Mathematical Theory of Communication", Bell System Technical Journal, 1948: <https://doi.org/10.1002/j.1538-7305.1948.tb01338.x>
- Richard Hamming, "Error Detecting and Error Correcting Codes", Bell System Technical Journal, 1950: <https://doi.org/10.1002/j.1538-7305.1950.tb00463.x>
- David Goldberg, "What Every Computer Scientist Should Know About Floating-Point Arithmetic", ACM Computing Surveys, 1991: <https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html>

**Next:** [Lesson 2: From switches to a thinking machine](02-logic-gates-and-the-cpu.md)
