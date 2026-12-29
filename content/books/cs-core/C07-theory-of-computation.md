# CS Core C7: Theory of computation

**For:** anyone who wants to know what computers can and cannot do, and why some problems stay slow on any hardware · **Before this:** [Lesson 2](../main-path/02-logic-gates-and-the-cpu.md), [CS Core 1](C01-discrete-math-and-logic.md) · **Time to read:** about 45 minutes, plus 2 hours for the build-alongs

## What you'll learn

- Alphabets, strings and languages in the formal sense
- Finite automata (DFA and NFA), with a Python simulator
- How regular expressions turn into automata, with a working mini regex engine
- Context-free grammars and pushdown automata, the theory behind every parser
- Turing machines, with a small simulator
- The Church-Turing thesis, decidability and the halting problem, explained carefully
- P, NP, NP-complete, reductions and the P vs NP question
- Why all of this matters to a working programmer

All code is in [code/cs-core/C07-theory/](../../../code/cs-core/C07-theory/README.md).

---

## 1. The big question

Theory of computation asks two questions about any problem:

1. **Computability:** can *any* computer solve it at all, given unlimited time and memory?
2. **Complexity:** if so, how much time and memory does it need as the input grows?

We cannot answer these by studying a laptop, which changes every year. Instead we study tiny, precise **models of computation** and climb a ladder of three:

| Model | Memory | Recognises | Real world twin |
|---|---|---|---|
| Finite automaton | Only its current state | Regular languages | Regex engines, lexers, protocol handlers, vending machines |
| Pushdown automaton | A stack | Context-free languages | Parsers for code, JSON, HTML |
| Turing machine | An unlimited tape | Everything computable | Every real computer (ignoring finite memory) |

Each step adds memory, and each step can solve problems the one below provably cannot.

## 2. Alphabets, strings and languages

- An **alphabet** Σ ("sigma") is a finite set of symbols, for example {0, 1}.
- A **string** is a finite sequence of symbols: `0110`, `1`, or the **empty string** ε ("epsilon").
- Σ* is the set of *all* strings over Σ, including ε.
- A **language** is any set of strings, that is, any subset of Σ*.

Examples over {0, 1}: L1 = strings ending in `01`; L2 = binary numbers divisible by 3 (`0`, `11`, `110`, `1001`, ...); L3 = some 0s followed by the same number of 1s (ε, `01`, `0011`, ...).

Why talk about languages? Because **any yes/no question is a language**. "Is n prime?" becomes "is this binary string in the language of primes?" "Does this file compile?" becomes "is this string a valid program?" A machine **solves** a problem if it can tell, for any string, whether it is in the language. One ruler for all problems.

## 3. Finite automata

### 3.1 The DFA

A **deterministic finite automaton** (DFA) is a set of states joined by arrows. It reads input one symbol at a time, follows exactly one arrow per symbol, and says yes if it ends in an **accepting state**. Formally: states Q, alphabet Σ, a transition function δ (delta) from (state, symbol) to state, a start state, and accepting states.

A DFA for L2 (divisible by 3): reading binary left to right, each bit doubles the value and adds itself. So we only need to remember **the value so far, mod 3**: three states.

```python
# from automata.py (simplified)
delta = {(r, b): (2 * r + int(b)) % 3 for r in range(3) for b in "01"}

def dfa_accepts(word, delta=delta, start=0, accept={0}):
    state = start
    for ch in word:
        state = delta[(state, ch)]      # exactly one move per symbol
    return state in accept

print(dfa_accepts("110"), dfa_accepts("101"))   # six: True, five: False
```

Reading `110`: state 0 to 1, 1 to 0, 0 to 0. The machine never stores the number, only a remainder. A DFA runs in **linear time** and **constant memory**, which is why they are everywhere: compiler lexers, TCP's connection states (LISTEN, ESTABLISHED, ...), traffic lights, UI wizards.

### 3.2 The NFA

A **non-deterministic finite automaton** (NFA) may have several arrows (or none) for one symbol, and **ε-moves** that read nothing. It accepts if **some** path ends in an accepting state. Think of it as running all paths at once.

For L1 (ends in `01`): stay in state `a` on anything, but on a `0` you may also jump to `b` ("I guess this is the second-to-last symbol"), and from `b` a `1` reaches accepting state `c`. The simulator tracks the **set** of possible states:

```python
# from automata.py
def accepts(self, word):
    current = self.eps_closure({self.start})   # every state we could be in
    for ch in word:
        current = self.step(current, ch)       # move all of them, then follow ε-moves
        if not current:
            return False
    return bool(current & self.accept)
```

### 3.3 NFAs are no more powerful than DFAs

Every NFA can be turned into an equivalent DFA by the **subset construction** (Rabin and Scott, 1959): each DFA state is a *set* of NFA states, exactly what our simulator tracks. An n-state NFA has at most 2^n subsets, so the DFA is finite, though possibly exponentially larger. `nfa_to_dfa` does this, and the tests check both machines agree on every string up to length 10. Non-determinism returns later as the "N" in NP, where nobody knows whether it adds power.

### 3.4 What finite automata cannot do

A DFA remembers only a fixed amount, so it cannot count without limit. L3 = {0^n 1^n} is **not regular**. The proof tool is the **pumping lemma**: in any long enough string of a regular language, some middle piece can be repeated and the result stays in the language. Pump the 0s of `000111` and you get unequal counts. Practical meaning: **a regex cannot match nested brackets of any depth**, which is why "parse HTML with regex" is a famous mistake.

## 4. Regular expressions are automata in disguise

Stephen Kleene defined **regular expressions** in 1951 with three operations: concatenation `ab`, union `a|b`, and the Kleene star `a*` (zero or more). `a+` and `a?` are shorthands. **Kleene's theorem**: regexes and finite automata describe exactly the same languages, the **regular languages**.

In 1968 Ken Thompson (later a creator of Unix) showed how to turn any regex into an NFA mechanically. **Thompson's construction** builds a fragment per piece and glues them with ε-moves:

```
 char a:  (s) --a--> (e)
 r|t:     (s) -ε-> [r] -ε-> (e)   and   (s) -ε-> [t] -ε-> (e)
 rt:      (s) -ε-> [r] -ε-> [t] -ε-> (e)
 r*:      like r, plus a skip edge (s) -ε-> (e) and a loop from r's end back to r's start
```

`regex_engine.py` does this in about 100 lines: a parser builds a tree, `build` makes the NFA, and section 3's simulator runs it.

```python
from regex_engine import fullmatch
print(fullmatch("(a|b)*abb", "aababb"))     # True
print(fullmatch("colou?r", "color"))        # True
print(fullmatch("(0|1(01*0)*1)*", "110"))   # True: the div-by-3 DFA written as a regex
```

The tests compare it against Python's `re.fullmatch` on every a/b string up to length 8.

**Catastrophic backtracking.** Python's, Java's and JavaScript's regex engines mostly **backtrack**: try one path, back up on failure, try another. That allows extras like backreferences (`(a+)\1`, which are not regular), but some patterns take exponential time. `re.fullmatch(r"(a+)+b", "a" * n)` must fail (no `b`), yet first tries every way of splitting the a's. When this lesson was tested, 20 a's took 0.03 s and 22 took 0.17 s; the time roughly doubles per extra `a`. A Thompson-style engine tracks a set of states, so it always runs in time proportional to pattern size × text length. Google's RE2 and Rust's `regex` crate work this way on purpose. The attack that exploits slow patterns is called **ReDoS** (regular expression denial of service).

## 5. Context-free grammars and pushdown automata

### 5.1 Grammars

A **context-free grammar** (CFG) describes a language with rewrite rules. Noam Chomsky formalised them in 1956; John Backus and Peter Naur used the same idea (BNF) to define ALGOL 60 in 1960, and every language spec since has a grammar.

```
expr   -> expr "+" term   | term
term   -> term "*" factor | factor
factor -> NUMBER | "(" expr ")"
```

Start from `expr` and replace names with options until only real symbols remain; the result is a **parse tree**, which compilers build (Lesson 7). The layering encodes precedence: `*` binds tighter because it sits lower. Grammars handle nesting: `S -> "0" S "1" | ε` generates {0^n 1^n}, which no DFA can. A grammar with two parse trees for one string is **ambiguous**, and language designers add rules to prevent that.

The parser inside `regex_engine.py` is a **recursive descent parser**: one function per grammar rule (the grammar is in its docstring), each calling the others. Most hand-written parsers, including those in GCC and Clang, work this way.

### 5.2 Pushdown automata

A **pushdown automaton** (PDA) is an NFA plus an unlimited **stack** whose top it can pop and push. For {a^n b^n}: push an X per a, pop one per b, accept if the stack is back to its bottom marker `$` when input ends.

```python
# from pda.py: (state, input or "", stack top) -> [(new state, string pushed in place of top)]
ANBN = {
    ("p", "a", "$"): [("p", "X$")],     ("p", "a", "X"): [("p", "XX")],   # push per a
    ("p", "b", "X"): [("q", "")],       ("q", "b", "X"): [("q", "")],     # pop per b
    ("p", "",  "$"): [("done", "$")],   ("q", "",  "$"): [("done", "$")], # empty stack: accept
}
```

The simulator explores every (state, position, stack) configuration breadth first, so it handles non-determinism. `pda.py` also has balanced brackets `([()])` and even palindromes like `abba`, where the machine must "guess" the middle. Unlike finite automata, **non-deterministic PDAs are strictly stronger than deterministic ones**; real parsers stick to grammars a deterministic PDA handles (the LL and LR families) because they parse in linear time. CFGs and PDAs describe exactly the same languages, the **context-free languages**.

### 5.3 What PDAs cannot do

{a^n b^n c^n} is not context-free: one stack matches a's against b's and then has nothing left to check the c's. Real languages have such rules too ("declare before use"), so compilers check them in a separate **semantic analysis** pass.

## 6. Turing machines

In 1936 Alan Turing, aged 24, modelled what a human calculator does: read symbols, keep a state of mind, write, move attention. A **Turing machine** has an infinite **tape** of cells, a **head** that reads, writes and moves left or right, a finite set of **states**, and a rule table: (state, symbol read) → (symbol to write, move, next state). Special states accept, reject or halt.

```python
# from turing.py (the loop, simplified)
while state not in ("halt", "accept", "reject"):
    if steps >= max_steps:
        return "no answer yet (step budget used up)"
    write, move, state = rules[(state, tape.get(head, "_"))]   # "_" is blank
    tape[head] = write
    head += {"L": -1, "R": 1, "S": 0}[move]
    steps += 1

INCREMENT = {                                   # add 1 to a binary number
    ("start", "0"): ("0", "R", "start"),        # walk right to the end
    ("start", "1"): ("1", "R", "start"),
    ("start", "_"): ("_", "L", "carry"),
    ("carry", "1"): ("0", "L", "carry"),        # 1 + carry = 0, keep carrying
    ("carry", "0"): ("1", "S", "halt"),         # 0 + carry = 1, done
    ("carry", "_"): ("1", "S", "halt"),         # new leading 1
}
# run_tm(INCREMENT, "1011") -> ('halt', '1100', 8): eleven + 1 = twelve
```

`python3 turing.py` shows the head moving step by step. It also has a machine for {a^n b^n c^n}, the language that beat the PDA: it crosses off one a, one b and one c per pass (as X, Y, Z). The tape is memory it can revisit, which a stack is not.

Note the `max_steps` budget: some machines never halt, and a simulator cannot wait forever, so it says "no answer yet". That phrase is section 8 in miniature.

**Universal machines.** Turing showed that a machine's rule table can be written on the tape, and one **universal Turing machine** can simulate any machine from its description. Programs are data: the stored-program idea behind every computer. Your Python interpreter is a universal machine.

## 7. The Church-Turing thesis

Alonzo Church defined computation with the **lambda calculus** (pure functions, the ancestor of Lisp and Haskell). It, Turing machines, and every model since (register machines, Conway's Game of Life, any programming language with unbounded memory, called **Turing complete**) compute exactly the same functions.

The **Church-Turing thesis**: *anything computable by a step-by-step mechanical procedure is computable by a Turing machine.* It is a thesis, not a theorem, because "mechanical procedure" is informal, but no counterexample has appeared in about 90 years. Quantum computers may be faster on some problems but compute the same set of functions. So if a problem is unsolvable in Python, it is unsolvable in C, CUDA or any future language.

## 8. Decidability and the halting problem

### 8.1 Decidable and recognisable

A language is **decidable** if some Turing machine always halts with the right yes/no ("is n prime?", "is this valid JSON?"). It is **recognisable** if a machine says yes on every yes-instance but may run forever on no-instances. Machines can be listed one by one like integers, but languages cannot (Cantor's diagonal argument), so **most languages are undecidable**. The shock is that some are useful questions.

### 8.2 The halting problem

**HALT:** given program P and input x, does P eventually stop on x? Turing proved in 1936 that **no program decides HALT for every P and x**. Slowly, in Python terms:

1. Suppose `halts(program, input)` always returns, and always correctly says True (stops) or False (runs forever).
2. Write:

```python
def troublemaker(program):
    if halts(program, program):    # would 'program' stop when fed its own code?
        while True:                # then do the opposite: loop forever
            pass
    else:
        return                     # it would loop, so stop
```

3. Run `troublemaker(troublemaker)`. If `halts` says True, troublemaker loops forever: `halts` was wrong. If it says False, troublemaker returns at once: wrong again.
4. So no correct `halts` can exist. This is a **diagonal argument**: an input built to make the decider contradict itself.

`halting.py` makes it concrete, with programs as Python generators so they can run for a limited number of steps. For any candidate decider, `make_troublemaker` builds its nemesis:

```
always_yes           claims halts=True, troublemaker really finished=False -> WRONG
always_no            claims halts=False, troublemaker really finished=True -> WRONG
try_it_for_a_while   never answers on its own troublemaker (endless recursion)
```

The "obvious" fix, running the program for a while, fails too: judging the troublemaker means running it, which asks the decider about itself, forever. And "not stopped after 1000 steps" never proves it won't stop at step 1001.

### 8.3 What the theorem does NOT say

It does not say we can never tell if a program halts: `print("hi")` obviously does, and tools prove termination for many real programs. It says **no single algorithm is correct on all programs**, so any analysis tool must sometimes say "I don't know" or be wrong.

### 8.4 Rice's theorem

Henry Rice proved (1951 thesis, published 1953) that **every non-trivial question about a program's behaviour** is undecidable: "does it ever divide by zero?", "does it leak a password?", "do these two functions compute the same thing?", "is this file malware?" That is why linters, type checkers, antivirus and static analysers are all **approximations** that either miss bugs or flag correct code. Type systems choose to reject some correct programs to guarantee the accepted ones have no type errors. It is mathematics, not laziness.

## 9. Complexity: P, NP and NP-complete

### 9.1 P and NP

**P** is the set of yes/no problems solvable in **polynomial time** (O(n), O(n log n), O(n³), ...): sorting, shortest paths, matching, and primality testing, shown to be in P in 2002 by the AKS algorithm of Manindra Agrawal, Neeraj Kayal and Nitin Saxena at IIT Kanpur. P is the rough definition of "efficiently solvable".

**NP** is the set of yes/no problems whose **yes answers can be checked in polynomial time** given a hint called a **certificate**. ("Non-deterministic polynomial": an NFA-style machine could guess the certificate, then check it.) **Subset sum** asks whether some subset of numbers hits a target exactly. Finding one may mean trying all 2^n subsets; checking a proposed one is a quick sum:

```python
# from np_demo.py
def subset_sum_verify(nums, target, certificate):     # linear time
    return (len(set(certificate)) == len(certificate)
            and all(0 <= i < len(nums) for i in certificate)
            and sum(nums[i] for i in certificate) == target)
```

`subset_sum_brute` tries all subsets. Measured here, with an impossible target to force a full search:

| n | Subsets tried | Time |
|---|---|---|
| 14 | 16,384 | 0.005 s |
| 18 | 262,144 | 0.1 s |
| 20 | 1,048,576 | 0.4 s |

Two extra numbers, four times the work; n = 60 would need about 10^18 tries. Checking stays instant. Every P problem is in NP; the open question is the reverse.

### 9.2 Reductions

A **reduction** from A to B quickly translates any instance of A into an instance of B with the same answer. A fast B solver then gives a fast A solver, so B is at least as hard as A.

Example in `np_demo.py`: an **independent set** is a set of vertices with no edge between them; a **vertex cover** touches every edge. S is independent exactly when everything outside S is a cover. So "independent set of size k?" equals "vertex cover of size n − k?", and the code finds a maximum independent set by searching for a minimum cover. Programmers reduce daily: "this timetabling problem is really graph colouring".

### 9.3 NP-complete and P vs NP

A problem is **NP-hard** if every NP problem reduces to it, and **NP-complete** if it is also in NP. In 1971 Stephen Cook (and independently Leonid Levin) proved **SAT** NP-complete: given a Boolean formula like (x1 OR NOT x2) AND (x2 OR x3), can some True/False assignment make it true? In 1972 Richard Karp showed 21 more problems NP-complete by reductions; thousands are known now:

| Problem | Everyday form |
|---|---|
| SAT | Dependency solving, hardware verification |
| Travelling salesman (decision form) | Is there a delivery tour shorter than L? |
| Graph colouring | Exam timetables, compiler register allocation |
| Knapsack, subset sum | Packing, budgeting |

Because they all reduce to each other, **a polynomial algorithm for one NP-complete problem gives one for all of NP**.

Is **P = NP**? Nobody knows. It is a Clay Mathematics Institute Millennium Prize Problem with a one million US dollar prize, and most researchers believe P ≠ NP. If P = NP with a practical algorithm, much cryptography would fall, since finding a key is a search whose guesses are easy to check. (Factoring, behind RSA, is not known to be NP-complete, but a fast general NP solver would still break it.) Related classes: **PSPACE** (polynomial memory, contains NP) and **EXPTIME** (exponential time, provably bigger than P).

## 10. Why this matters to a real programmer

1. **Spot NP-hard problems early.** "Optimal route for 500 stops" is the travelling salesman problem. Promise heuristics or approximations, not perfection.
2. **Use solvers.** SAT and SMT solvers (MiniSat, Z3) and optimisation solvers (Google OR-Tools) handle many huge real instances fast despite exponential worst cases. Some package managers, conda among them, use SAT solving to pick compatible versions.
3. **Right tool for text.** Regular languages for tokens, grammars for nesting, linear-time regex engines when users supply patterns.
4. **Analysis tools approximate.** Rice's theorem is why tests are still needed.
5. **Draw the state machine.** Many UI, protocol and game bugs vanish when you design the DFA first and code an explicit `state` variable.

## 11. How this field got here

| Year | Milestone |
|---|---|
| 1936 | Turing machines and the halting problem; Church's lambda calculus |
| 1951 to 1959 | Kleene's regular expressions; Chomsky's grammars (1956); Rabin and Scott's NFAs (Turing Award 1976) |
| 1965 | Hartmanis and Stearns found complexity theory |
| 1968 | Thompson's regex-to-NFA construction |
| 1971 to 1972 | Cook and Levin: SAT is NP-complete; Karp's 21 problems |
| 2002 | AKS: primality is in P |
| 2000s onward | SAT and SMT solvers become fast enough for industry |

## 12. How AI is changing it

- **Formal languages as a ruler for AI.** Researchers test which languages in this hierarchy transformers can learn and generalise, for example deeply nested brackets on inputs longer than training.
- **The limits still apply.** An LLM cannot decide halting or solve NP-complete problems in general. When one writes a fast "solver" for an NP-hard task, check whether it is a heuristic.
- **LLM plus solver.** A common pattern: the LLM turns a messy problem into a formal model (SAT, SMT, integer programming) and an exact solver solves it.
- **Proofs.** Proof assistants like Lean check proofs mechanically; AI systems increasingly help find proofs that the checker then verifies.
- **Constrained generation.** Tools that force an LLM to emit valid JSON run a finite automaton or PDA beside the model and block tokens that would break the grammar: sections 3 and 5 inside AI products.

---

## Build along

Everything is in `code/cs-core/C07-theory/`; only Python 3 is needed.

| File | What it does |
|---|---|
| `automata.py` | DFA, NFA, ε-closure, subset construction |
| `regex_engine.py` | Recursive descent regex parser, Thompson's construction, full match |
| `pda.py` | Non-deterministic PDA simulator: a^n b^n, brackets, even palindromes |
| `turing.py` | Turing machines: increment, a^n b^n c^n, one that never halts |
| `halting.py` | The troublemaker against three candidate halting deciders |
| `np_demo.py` | Subset sum and SAT (brute force vs verify), independent set via vertex cover |
| `test_theory.py` | 15 tests: `python3 -m unittest -v test_theory.py` |

## Key terms

- **Alphabet / string / language / ε**: symbols / sequences of them / a set of sequences / the empty string
- **DFA / NFA / subset construction**: one move per symbol / any number plus ε-moves / NFA to DFA
- **Regular language / pumping lemma**: described by a regex / a tool to prove a language is not regular
- **CFG / PDA**: grammar of rewrite rules / automaton with a stack
- **Turing machine / universal TM / Turing complete**
- **Church-Turing thesis**: mechanical computation equals Turing machine computation
- **Decidable / recognisable / halting problem / Rice's theorem**
- **P / NP / NP-hard / NP-complete / reduction / certificate**

## Check yourself

1. Sketch a DFA over {a, b} accepting strings with an even number of a's. Why can no DFA accept strings with equal numbers of a's and b's?
2. Why can a backtracking engine take exponential time on `(a+)+b` while a Thompson NFA simulation cannot?
3. Walk through why `troublemaker(troublemaker)` defeats any claimed halting decider, then say what the theorem does not claim.
4. A friend says "my scheduling problem is NP-complete, so it can't be solved." What is right and wrong here, and what would you do?

## Try this next

1. Add `minimise()` to the DFA class: merge states that no string can tell apart. Test it on `nfa_to_dfa`'s output.
2. Write a Turing machine for unary addition (`111+11` becomes `11111`) and add a test.
3. Encode graph 3-colouring as SAT clauses and solve small graphs with `sat_brute`.

## Go deeper (MTech / PhD level)

- *Introduction to the Theory of Computation* by Michael Sipser: the standard, very clear textbook for this whole lesson, with full proofs.
- *Introduction to Automata Theory, Languages, and Computation* by Hopcroft, Motwani and Ullman: more depth on automata, grammars and parsing.
- *Computational Complexity: A Modern Approach* by Sanjeev Arora and Boaz Barak: graduate complexity, from NP to randomness and quantum.
- Alan Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem" (1936): the founding paper, surprisingly readable.
- Stephen Cook, "The Complexity of Theorem-Proving Procedures" (1971), and Richard Karp, "Reducibility Among Combinatorial Problems" (1972): the birth of NP-completeness.

**Back to:** [README](../../reference/contents.md)
