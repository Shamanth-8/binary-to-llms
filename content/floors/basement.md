---
year: 0
title: "Basement: ideas before 1936"
era: Foundations
books: [M1, M2, C1]
---

Long before electricity, people built tools to help them count. The abacus, used for thousands of years, stores numbers as beads on rods. In 1642 Blaise Pascal built a gear-driven adding machine. Around 1679 Gottfried Leibniz worked out binary arithmetic, counting with only 0 and 1, and published it in 1703. In 1804 the Jacquard loom used punched cards to control woven patterns, so a machine could follow stored instructions.

In the 1820s and 1830s Charles Babbage designed the Difference Engine and then the Analytical Engine, a general-purpose mechanical computer that was never finished. In 1843 Ada Lovelace published notes on it, including a step-by-step method for computing Bernoulli numbers, often called the first published algorithm. In 1854 George Boole showed that logic itself could be written as algebra of true and false.

Herman Hollerith's punched-card tabulators sped up the 1890 US census, and his company later became part of IBM. In 1928 David Hilbert asked whether a mechanical method could decide every mathematical statement. In 1931 Kurt Gödel proved that any consistent system rich enough for arithmetic contains true statements it cannot prove. The question of what machines can and cannot do was now ready to be answered, one floor up.

## On this floor

- **M1, Binary, the language of on and off**: see why Leibniz's 0 and 1 became the alphabet of every computer.
- **M2, From switches to a thinking machine**: follow the path from Boole's logic and Babbage's gears to a real processor.
- **C1, Discrete maths and logic**: learn the true-and-false algebra Boole invented, the way programmers use it today.

## Try this

Count to ten in binary, the way Leibniz did:

```python
for n in range(11):
    print(n, bin(n)[2:])
```
