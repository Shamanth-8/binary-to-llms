---
name: "Compilers and language design"
floor: systems
languages: [c, cpp, ocaml, rust, haskell, scheme]
books: [C6, M7]
order: 22
---

Programs that translate programs.

## What it is

A compiler reads your code, checks it, improves it and writes instructions for a machine. The same skills build linters, code formatters and small special-purpose languages. Making a toy language is one of the best projects in computing.

> **Real-life example:** A translator who reads a whole letter, understands it, then writes it again in another language.

## The main ideas

- **Lexer:** splits text into words
- **Parser:** finds the grammar
- **Syntax tree:** the program as a branching diagram
- **Optimiser:** same result, less work
- **Code generation:** writing the final instructions

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Evaluate a sum from text
2. Add variables
3. Add if and loops
4. Compile to a small virtual machine
5. Try LLVM

**Build this first:** A calculator language with variables and brackets.

### Level 2: Confident

- Write a parser by hand
- Report errors with line numbers
- Run your language on a small virtual machine

### Level 3: Advanced

- Static single assignment form
- Register allocation
- Type checking and inference

### Level 4: Master's level

- Program analysis and optimisation theory
- Just-in-time compilation
- Verified compilers

**A master's-size project:** Add one optimisation to a small compiler and prove, or test very hard, that it never changes a program's meaning.

## Learn it, level by level

**1. Beginner.** A compiler turns code people can read into instructions a machine can run. It works in stages: **lexing** splits text into tokens, **parsing** builds a tree of meaning, and **code generation** emits instructions.

**2. Confident.** In between, the compiler checks types and **optimises**: folding constants, removing dead code, keeping values in registers. Interpreters run the tree directly instead of producing machine code. Many languages do both (bytecode plus a JIT).

**3. Advanced.** Advanced topics: intermediate representations (SSA), register allocation, LLVM, garbage collection, and writing a small language end to end.

**4. Master's level.** Master's level: program analysis, verified compilers, MLIR and compilers for AI accelerators (see C6).

## See it in code

```python
import re

def tokens(src):
    return re.findall(r"\d+|[-+*/()]", src)

def parse(toks):                      # expression := term (('+'|'-') term)*
    def expr(i):
        node, i = term(i)
        while i < len(toks) and toks[i] in "+-":
            op, (right, i) = toks[i], term(i + 1)
            node = (op, node, right)
        return node, i
    def term(i):
        node, i = atom(i)
        while i < len(toks) and toks[i] in "*/":
            op, (right, i) = toks[i], atom(i + 1)
            node = (op, node, right)
        return node, i
    def atom(i):
        if toks[i] == "(":
            node, i = expr(i + 1)
            return node, i + 1
        return int(toks[i]), i + 1
    return expr(0)[0]

def compile_to_stack(node, out):      # code generation for a stack machine
    if isinstance(node, int):
        out.append(f"PUSH {node}")
    else:
        compile_to_stack(node[1], out); compile_to_stack(node[2], out)
        out.append({"+": "ADD", "-": "SUB", "*": "MUL", "/": "DIV"}[node[0]])
    return out

tree = parse(tokens("2 + 3 * (4 - 1)"))
print("tree:", tree)
print("code:", compile_to_stack(tree, []))
```

**What you should see:** The parse tree respects maths order (multiply before add), and the generated stack code would compute 11. Every compiler, from C to Python, follows these stages.

```text
tree: ('+', 2, ('*', 3, ('-', 4, 1)))
code: ['PUSH 2', 'PUSH 3', 'PUSH 4', 'PUSH 1', 'SUB', 'MUL', 'ADD']
```

## Tools you will meet

- LLVM
- Tree-sitter
- ANTLR
- Compiler Explorer

## Where it can lead

- Compiler engineer
- Language tools developer
- Researcher

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Efficiently computing static single assignment form and the control dependence graph](https://doi.org/10.1145/115372.115320) (Cytron and others, 1991). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [LLVM: A compilation framework for lifelong program analysis and transformation](https://doi.org/10.1109/cgo.2004.1281665) (Lattner and others, 2004). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Formal verification of a realistic compiler](https://doi.org/10.1145/1538788.1538814) (Leroy, 2009). Paper. Read it with a question in mind: what has changed since it was published?
4. *Crafting Interpreters* (Nystrom, first published 2021). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
