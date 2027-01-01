# Lesson M2: From switches to a thinking machine (logic gates and the CPU)

**Era:** 1936 to today · **Time to read:** about 50 minutes

## What you'll learn

- How simple switches can make decisions (logic gates)
- How gates add numbers
- What the CPU, memory and storage actually do
- The "fetch, decode, execute" loop every computer runs
- Why chips kept getting faster (Moore's law), and why that mattered for AI
- How to simulate gates, an adder, a memory bit and a tiny CPU in Python
- What limits chips today, and how speed tricks led to security bugs like Spectre

---

> **Level 1: Beginner.** Sections 1 to 3. You know the basic gates and how gates can add and remember.

## 1. Logic gates: switches that decide

A **logic gate** is a tiny circuit that takes one or two bits in and gives one bit out according to a fixed rule. Three gates are enough to build any computer.

> **Real-life example:** A lift door stays shut unless the lift is stopped AND someone pressed the button. A car's interior light comes on if the driver's door OR the passenger door is open. Both are logic gates you use every day.

**NOT** flips the input.

| In | Out |
|---|---|
| 0 | 1 |
| 1 | 0 |

**AND** gives 1 only if *both* inputs are 1. (Think: "I'll go out if it's sunny AND I'm free.")

| A | B | A AND B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

**OR** gives 1 if *at least one* input is 1.

| A | B | A OR B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

Two more you'll meet often:

- **XOR** (exclusive or): 1 if the inputs are *different*.
- **NAND** (NOT AND): surprisingly, you can build *every* other gate from NAND gates alone. Real chips use this fact.

These tables are George Boole's 1854 logic, and Claude Shannon showed in 1937 that relay and switch circuits could carry them out.

#### See it in code

Here every gate is built from NAND alone, the way real chips use one kind of gate again and again:

```python
def NAND(a, b): return 0 if a and b else 1
def NOT(a):     return NAND(a, a)
def AND(a, b):  return NOT(NAND(a, b))
def OR(a, b):   return NAND(NOT(a), NOT(b))
def XOR(a, b):  return AND(OR(a, b), NAND(a, b))

print("A B | AND OR XOR NAND")
for a in (0, 1):
    for b in (0, 1):
        print(f"{a} {b} |  {AND(a, b)}   {OR(a, b)}   {XOR(a, b)}   {NAND(a, b)}")
```

```text
A B | AND OR XOR NAND
0 0 |  0   0   0   1
0 1 |  0   1   1   1
1 0 |  0   1   1   1
1 1 |  1   1   0   0
```

**Try it yourself.** A security door opens if (a valid card is shown AND it is daytime) OR the guard presses override. Write the rule with gates. *(Answer: `OR(AND(card, daytime), override)`.)*

## 2. Gates that add

Adding two single bits:

> **Real-life example:** Every UPI payment your phone checks, every balance your bank updates, goes through adder circuits like this one, billions of times a second.

| A | B | Sum | Carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

Look closely: **Sum is exactly XOR**, and **Carry is exactly AND**. So one XOR gate plus one AND gate makes a **half adder**. Chain these (with a small extension called a full adder) and you can add 8, 32 or 64-bit numbers.

Subtraction uses addition plus two's complement. Multiplication is repeated shifting and adding. So arithmetic is really just patterns of gates.

A **full adder** adds three bits: A, B and the carry coming in from the column to its right. It is two half adders and an OR gate:

```mermaid
flowchart LR
    A[A] --> H1[Half adder 1]
    B[B] --> H1
    H1 -- sum --> H2[Half adder 2]
    Cin[Carry in] --> H2
    H2 -- sum --> S[Sum out]
    H1 -- carry --> O[OR]
    H2 -- carry --> O
    O --> Cout[Carry out]
```

**Worked example.** Chain four full adders and you can add two 4-bit numbers. This code does exactly that with gates only, and checks the answer against Python's own `+`:

```python
def XOR(a, b): return a ^ b
def AND(a, b): return a & b
def OR(a, b):  return a | b

def full_adder(a, b, carry_in):
    s1 = XOR(a, b)
    total = XOR(s1, carry_in)
    carry_out = OR(AND(a, b), AND(s1, carry_in))
    return total, carry_out

def add4(x, y):
    bits_x = [(x >> i) & 1 for i in range(4)]     # lowest bit first
    bits_y = [(y >> i) & 1 for i in range(4)]
    carry, result = 0, 0
    for i in range(4):
        s, carry = full_adder(bits_x[i], bits_y[i], carry)
        result |= s << i
    return result, carry

for x, y in [(6, 7), (9, 3), (15, 1)]:
    r, c = add4(x, y)
    print(f"{x:04b} + {y:04b} = {c}{r:04b}  ({x} + {y} = {r + 16 * c}, Python says {x + y})")
```

```text
0110 + 0111 = 01101  (6 + 7 = 13, Python says 13)
1001 + 0011 = 01100  (9 + 3 = 12, Python says 12)
1111 + 0001 = 10000  (15 + 1 = 16, Python says 16)
```

**Try it yourself.** Why does 15 + 1 produce a carry out of the last adder? *(Answer: 1111 + 0001 = 10000, which needs 5 bits; the fifth bit is the final carry, and in a 4-bit machine it would be lost, which is called overflow.)*

## 3. Gates that remember

If you wire two gates so the output feeds back into the input, the circuit "holds" its value even after the input changes. This is a **latch** or **flip-flop**: one bit of memory. Group flip-flops together and you get **registers**, tiny super-fast storage slots inside the processor.

> **Real-life example:** When you type a digit on a calculator, it stays on the screen after you lift your finger because a set of flip-flops is holding it.

So from gates you get both **calculation** and **memory**. That's all a computer needs.

**Worked example.** An SR latch is two NOR gates, each feeding the other. Pulse Set and it stores 1; pulse Reset and it stores 0; with both inputs at 0 it simply remembers:

```python
def NOR(a, b): return 0 if (a or b) else 1

q, q_bar = 0, 1
def latch(s, r):
    global q, q_bar
    for _ in range(3):                  # let the feedback settle
        q, q_bar = NOR(r, q_bar), NOR(s, q)
    return q

for s, r, what in [(1, 0, "set"), (0, 0, "hold"), (0, 0, "hold"), (0, 1, "reset"), (0, 0, "hold")]:
    print(f"S={s} R={r} ({what:5}) -> stored bit {latch(s, r)}")
```

```text
S=1 R=0 (set  ) -> stored bit 1
S=0 R=0 (hold ) -> stored bit 1
S=0 R=0 (hold ) -> stored bit 1
S=0 R=1 (reset) -> stored bit 0
S=0 R=0 (hold ) -> stored bit 0
```

**Try it yourself.** What should never happen to an SR latch, and why? *(Answer: S and R both 1 at once: both outputs go to 0, and when both return to 0 the stored value depends on which gate is faster, so it is unpredictable.)*

> **Level 2: Confident.** Sections 4 and 5. You know how hardware grew from tubes to chips, and what each part of a computer does.

## 4. The hardware story

| Year | Milestone |
|---|---|
| 1936 | Alan Turing describes the "Turing machine": a theoretical device that can compute anything computable by following simple rules. It defines what "a computer" means |
| 1945 | ENIAC completed (unveiled publicly Feb 1946), built with about 18,000 vacuum tubes. Rewiring it for a new task took days |
| 1945 | John von Neumann's EDVAC report describes the **stored-program** design: keep the program in memory alongside the data |
| 1947 | The **transistor** is invented at Bell Labs (Bardeen, Brattain, Shockley). Smaller, cooler and more reliable than vacuum tubes |
| 1958–59 | The **integrated circuit**: many transistors on one chip (Jack Kilby at Texas Instruments, Robert Noyce at Fairchild) |
| 1965 | Gordon Moore predicts the number of transistors on a chip will keep doubling regularly (he later settled on about every two years) |
| 1971 | Intel 4004, the first commercial **microprocessor**: a whole CPU on one chip with about 2,300 transistors |

> **Real-life example:** ENIAC filled a room and used as much power as a small street; the chip in a cheap smartwatch today is millions of times faster and runs on a tiny battery.

Today a phone chip has well over ten billion transistors. Each one is still just an on/off switch.

## 5. The parts of a computer

Think of a kitchen.

> **Real-life example:** When your laptop slows down with 40 browser tabs open, RAM is full and the system is moving data back and forth to the much slower SSD.

- **CPU (Central Processing Unit)** is the cook. It does the actual work, one instruction at a time, very fast.
  - **ALU** (Arithmetic Logic Unit): the part that adds, compares and does AND/OR. Built from the gates above.
  - **Control unit**: reads each instruction and tells the ALU and memory what to do.
  - **Registers**: the cook's hands. A few dozen tiny slots holding the numbers being worked on right now.
- **Cache**: the countertop. Small, fast memory right next to the CPU for things used often.
- **RAM (main memory)**: the fridge. Holds the running programs and their data. Fast, but loses everything when power goes off.
- **Storage (SSD / hard disk)**: the pantry. Huge and permanent, but much slower.
- **Input/output**: keyboard, screen, network card. The doors of the kitchen.

### Speed differences matter

Rough orders of magnitude (they vary by machine):

| Where data lives | Rough time to reach it |
|---|---|
| Register | under a nanosecond |
| Cache | a few nanoseconds |
| RAM | ~100 nanoseconds |
| SSD | tens to hundreds of microseconds |
| Network across the world | ~100+ milliseconds |

**Worked example.** Scale the times up so a register takes 1 second. Then cache is a few seconds, RAM is a few minutes, an SSD read is a few days, and a message across the world takes years. Seen this way, it is clear why a program that reads data in order, so the cache can help, can be many times faster than one that jumps around.

**Try it yourself.** If one RAM access costs 100 nanoseconds and a cache hit 1 nanosecond, how long do 1,000 accesses take with 90% cache hits? *(Answer: 900 hits x 1 ns + 100 misses x 100 ns = 10,900 ns, about 11 microseconds, of which the 10% misses take over 90%.)*

That's why programmers care about memory: a lot of making software fast is about keeping data close to the CPU. The same idea returns in AI, where moving model weights in and out of GPU memory is often the real bottleneck.

> **Level 3: Advanced.** Sections 6 to 8. You understand the stored-program loop, why GPUs suit AI and why chips went multi-core.

## 6. The von Neumann idea and the fetch-decode-execute loop

Early machines like ENIAC were programmed by plugging cables. The stored-program idea said: **instructions are just numbers, so store them in memory like any other data.** To change the program, just load different numbers. Almost every computer since follows this design.

> **Real-life example:** Installing an app from the Play Store is the stored-program idea at work: the same phone becomes a new machine just by loading different numbers into memory.

The CPU then runs one loop, billions of times a second:

1. **Fetch** the next instruction from memory (its address is kept in a register called the *program counter*).
2. **Decode** it: work out what it means ("add these two registers").
3. **Execute** it using the ALU.
4. Move the program counter to the next instruction and repeat.

A **clock** ticks to keep everything in step. A 3 GHz CPU ticks 3 billion times a second.

The loop as a picture:

```mermaid
flowchart LR
    F[Fetch instruction at program counter] --> D[Decode it]
    D --> E[Execute in the ALU or memory]
    E --> U[Update the program counter]
    U --> F
```

**Worked example.** A tiny CPU in Python. Memory holds both the program (as numbers) and the data, which is the stored-program idea. This program adds the numbers 1 to 5 using a loop made from a conditional jump:

```python
# instruction format: (opcode, operand)
LOAD, ADD, STORE, JUMP_IF_NOT_ZERO, DEC, HALT = range(6)
memory = [
    (LOAD, 20), (ADD, 21), (STORE, 20),    # total = total + counter
    (LOAD, 21), (DEC, 0), (STORE, 21),     # counter = counter - 1
    (JUMP_IF_NOT_ZERO, 0),                 # loop while counter is not 0
    (HALT, 0),
] + [None] * 12 + [0, 5]                   # address 20: total, address 21: counter

pc, acc, steps = 0, 0, 0
while True:
    op, arg = memory[pc]                  # fetch and decode
    pc += 1
    steps += 1
    if op == LOAD: acc = memory[arg]      # execute
    elif op == ADD: acc += memory[arg]
    elif op == STORE: memory[arg] = acc
    elif op == DEC: acc -= 1
    elif op == JUMP_IF_NOT_ZERO and acc != 0: pc = arg
    elif op == HALT: break
print(f"total = {memory[20]} after {steps} instructions")
```

```text
total = 15 after 36 instructions
```

**Try it yourself.** Change the program to add 1 to 10. What must change, and how many instructions will run? *(Answer: only the data at address 21, from 5 to 10; the loop body is 7 instructions, so 10 x 7 + 1 = 71 instructions.)*

## 7. CPU vs GPU, and why AI needed GPUs

A **CPU** has a few powerful cores, each very good at doing one complicated thing after another (branching, decisions, varied tasks).

> **Real-life example:** The AI models behind chatbots are trained on thousands of GPUs at once, because each GPU can do trillions of simple multiplications a second.

A **GPU (Graphics Processing Unit)** was designed to colour millions of screen pixels at once. It has thousands of simpler cores that all do the same small maths operation on different data at the same time.

It turned out that training neural networks is mostly one operation, **multiplying big grids of numbers (matrices)**, repeated enormously. That is exactly what GPUs are good at. NVIDIA's CUDA (2007) let programmers use GPUs for general maths, and in 2012 a neural network trained on two GPUs (AlexNet) changed AI. You'll see that story in Lesson 15.

## 8. The end of "free speed"

For decades, chips got faster every year because transistors shrank and clock speeds rose. Around the mid-2000s clock speeds stopped climbing much because chips got too hot. Instead, makers added **more cores**. Software had to learn to do many things in parallel to keep getting faster. This shift is one reason languages like Go and tools for concurrency became popular (Lesson 12), and why parallel hardware like GPUs became so central.

> **Real-life example:** Phone makers advertise 8-core chips rather than higher clock speeds, because adding cores, not raising the clock, is how chips get faster today.

> **Level 4: Master's and PhD level.** Section 9. You know the physical limits that shape today's chips, and how speed tricks created a new kind of security bug.

## 9. Limits and surprises at the research frontier

> **Real-life example:** In January 2018, almost every computer, phone and cloud server in the world needed urgent security updates, because researchers showed that a speed trick built into processors for decades could leak secrets between programs. The bugs were named Spectre and Meltdown.

**Why clock speeds stopped.** For decades, shrinking transistors let chips run faster without using more power per area, a pattern called **Dennard scaling** after a 1974 paper by Robert Dennard and colleagues at IBM. Around 2005 it broke down: tiny transistors leak current even when off, so faster clocks made chips too hot to cool. Moore's law (more transistors) continued for years, but the extra transistors went into more cores, bigger caches and special units, not higher clock speeds. Today a large share of a chip may have to stay switched off at any moment to keep within its power budget, a problem researchers call **dark silicon**.

**Amdahl's law** says what more cores can achieve. If a fraction p of a program can run in parallel on n cores, the best speed-up is 1 / ((1 - p) + p / n). Even with unlimited cores, the serial part sets a ceiling: a program that is 95% parallel can never run more than 20 times faster.

**Speculation and its side effects.** To avoid waiting, modern CPUs guess which way a branch will go and run instructions ahead before they know the guess is right (**speculative execution**). If the guess was wrong, the results are thrown away, but the cache may still hold traces of the data touched. **Spectre** (Kocher and others, 2018) showed that an attacker can train the branch predictor to make a victim program speculatively read a secret, then measure cache timing to recover it. It broke the assumption that work thrown away leaves no trace, and fixes still cost performance today.

**Specialised chips.** Because general-purpose cores stopped getting much faster, computer architects now build **domain-specific accelerators**: GPUs, Google's TPUs for neural networks, and chips for video, cryptography and networking. Researchers argue this is a new golden age for computer architecture, in which hardware and software are designed together.

```mermaid
flowchart TD
    A[Attacker trains branch predictor] --> B[Victim code guesses wrongly]
    B --> C[CPU speculatively reads a secret]
    C --> D[Secret-dependent line loaded into cache]
    D --> E[Results discarded, cache trace remains]
    E --> F[Attacker times memory reads to recover the secret]
```

```python
def amdahl(p, n):
    return 1 / ((1 - p) + p / n)

for p in (0.50, 0.90, 0.95, 0.99):
    row = "  ".join(f"{amdahl(p, n):6.1f}x" for n in (4, 16, 64, 1024))
    print(f"{int(p * 100)}% parallel: {row}   limit {1 / (1 - p):.0f}x")
```

**What you should see:** The speed-up with 4, 16, 64 and 1,024 cores for programs that are 50% to 99% parallel, and the ceiling each can never pass, however many cores you add.

```text
50% parallel:    1.6x     1.9x     2.0x     2.0x   limit 2x
90% parallel:    3.1x     6.4x     8.8x     9.9x   limit 10x
95% parallel:    3.5x     9.1x    15.4x    19.6x   limit 20x
99% parallel:    3.9x    13.9x    39.3x    91.2x   limit 100x
```

**Try it yourself.** A training job is 98% parallel. Is it worth moving from 256 to 1,024 GPUs? *(Answer: Amdahl gives about 41.9x on 256 and 47.7x on 1,024, so four times the GPUs buy only about 14% more speed; the 2% serial part, such as loading data, dominates. Real clusters fight exactly this.)*

**Research questions.** How can processors keep speculative execution's speed without leaking secrets, and can such designs be proved safe? Which workloads justify their own accelerator, and how should compilers target many different kinds of chip?

---

## Key terms

- **Logic gate**: a circuit implementing AND, OR, NOT and friends
- **Transistor**: the electronic switch everything is built from
- **CPU / ALU / register**: the processor, its maths unit, and its tiny internal slots
- **RAM vs storage**: fast temporary memory vs slow permanent memory
- **Stored-program (von Neumann) design**: instructions live in memory as data
- **Fetch-decode-execute**: the loop a CPU repeats forever
- **GPU**: processor with thousands of simple cores doing the same maths in parallel
- **Full adder**: a circuit that adds two bits and an incoming carry
- **Flip-flop / latch**: gates wired with feedback to store one bit
- **Amdahl's law**: the limit on speed-up set by the part of a program that cannot run in parallel
- **Speculative execution**: running instructions ahead on a guess, which made Spectre possible

## Check yourself

1. Which two gates make a half adder?
2. Why was storing programs in memory such a big deal compared with ENIAC's cables?
3. Put these in order from fastest to slowest: SSD, register, RAM, cache.
4. In one sentence, why are GPUs good for training neural networks?
5. Build OR from NAND gates only. *(Answer: OR(a, b) = NAND(NAND(a, a), NAND(b, b)).)*
6. Why did adding cores replace raising clock speeds around 2005? *(Answer: Dennard scaling ended: tiny transistors leak current, so faster clocks made chips too hot.)*

## Try this next

- Extend the 4-bit adder to 8 bits and add subtraction using two's complement from Lesson M1.
- Add a `JUMP` and a `MUL` instruction to the tiny CPU and write a program that computes 5 factorial.
- Play a free online logic-gate game such as Nandgame, which builds a whole computer from NAND gates.

## Go deeper (MTech / PhD level)

- Paul Kocher and others, "Spectre Attacks: Exploiting Speculative Execution", 2018: <https://arxiv.org/abs/1801.01203>
- John Hennessy and David Patterson, *Computer Architecture: A Quantitative Approach*, the standard graduate textbook; read the chapters on memory hierarchy and instruction-level parallelism.

**Previous:** [Lesson 1](01-binary-the-language-of-on-and-off.md) · **Next:** [Lesson 3: Talking to the machine (machine code and assembly)](03-machine-code-and-assembly.md)
