# Lesson M2: From switches to a thinking machine (logic gates and the CPU)

**Era:** 1936 to 1971 · **Time to read:** about 25 minutes

## What you'll learn

- How simple switches can make decisions (logic gates)
- How gates add numbers
- What the CPU, memory and storage actually do
- The "fetch, decode, execute" loop every computer runs
- Why chips kept getting faster (Moore's law), and why that mattered for AI

---

## 1. Logic gates: switches that decide

A **logic gate** is a tiny circuit that takes one or two bits in and gives one bit out according to a fixed rule. Three gates are enough to build any computer.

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

## 2. Gates that add

Adding two single bits:

| A | B | Sum | Carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

Look closely: **Sum is exactly XOR**, and **Carry is exactly AND**. So one XOR gate plus one AND gate makes a **half adder**. Chain these (with a small extension called a full adder) and you can add 8, 32 or 64-bit numbers.

Subtraction uses addition plus two's complement. Multiplication is repeated shifting and adding. So arithmetic is really just patterns of gates.

## 3. Gates that remember

If you wire two gates so the output feeds back into the input, the circuit "holds" its value even after the input changes. This is a **latch** or **flip-flop**: one bit of memory. Group flip-flops together and you get **registers**, tiny super-fast storage slots inside the processor.

So from gates you get both **calculation** and **memory**. That's all a computer needs.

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

Today a phone chip has well over ten billion transistors. Each one is still just an on/off switch.

## 5. The parts of a computer

Think of a kitchen.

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

That's why programmers care about memory: a lot of making software fast is about keeping data close to the CPU. The same idea returns in AI, where moving model weights in and out of GPU memory is often the real bottleneck.

## 6. The von Neumann idea and the fetch-decode-execute loop

Early machines like ENIAC were programmed by plugging cables. The stored-program idea said: **instructions are just numbers, so store them in memory like any other data.** To change the program, just load different numbers. Almost every computer since follows this design.

The CPU then runs one loop, billions of times a second:

1. **Fetch** the next instruction from memory (its address is kept in a register called the *program counter*).
2. **Decode** it: work out what it means ("add these two registers").
3. **Execute** it using the ALU.
4. Move the program counter to the next instruction and repeat.

A **clock** ticks to keep everything in step. A 3 GHz CPU ticks 3 billion times a second.

## 7. CPU vs GPU, and why AI needed GPUs

A **CPU** has a few powerful cores, each very good at doing one complicated thing after another (branching, decisions, varied tasks).

A **GPU (Graphics Processing Unit)** was designed to colour millions of screen pixels at once. It has thousands of simpler cores that all do the same small maths operation on different data at the same time.

It turned out that training neural networks is mostly one operation, **multiplying big grids of numbers (matrices)**, repeated enormously. That is exactly what GPUs are good at. NVIDIA's CUDA (2007) let programmers use GPUs for general maths, and in 2012 a neural network trained on two GPUs (AlexNet) changed AI. You'll see that story in Lesson 15.

## 8. The end of "free speed"

For decades, chips got faster every year because transistors shrank and clock speeds rose. Around the mid-2000s clock speeds stopped climbing much because chips got too hot. Instead, makers added **more cores**. Software had to learn to do many things in parallel to keep getting faster. This shift is one reason languages like Go and tools for concurrency became popular (Lesson 12), and why parallel hardware like GPUs became so central.

---

## Key terms

- **Logic gate**: a circuit implementing AND, OR, NOT and friends
- **Transistor**: the electronic switch everything is built from
- **CPU / ALU / register**: the processor, its maths unit, and its tiny internal slots
- **RAM vs storage**: fast temporary memory vs slow permanent memory
- **Stored-program (von Neumann) design**: instructions live in memory as data
- **Fetch-decode-execute**: the loop a CPU repeats forever
- **GPU**: processor with thousands of simple cores doing the same maths in parallel

## Check yourself

1. Which two gates make a half adder?
2. Why was storing programs in memory such a big deal compared with ENIAC's cables?
3. Put these in order from fastest to slowest: SSD, register, RAM, cache.
4. In one sentence, why are GPUs good for training neural networks?

**Previous:** [Lesson 1](01-binary-the-language-of-on-and-off.md) · **Next:** [Lesson 3: Talking to the machine (machine code and assembly)](03-machine-code-and-assembly.md)
