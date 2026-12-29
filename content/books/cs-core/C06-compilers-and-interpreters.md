# CS Core C6: How compilers and interpreters work

**For:** anyone who has used Python, C and maybe a bit of JavaScript and now wants to know what happens between typing code and the computer running it · **Before this:** [Lesson 7](../main-path/07-high-level-languages-compilers-interpreters.md) · **Time to read:** about 70 minutes, plus two hours to build your own language

## What you'll learn

- The **pipeline** every language implementation follows: lex, parse, analyse, then interpret or generate code
- **Lexing**: turning characters into tokens
- **Grammars**, precedence and associativity, and **recursive-descent parsing**
- **Abstract syntax trees** (ASTs) and **semantic analysis**
- **Tree-walking interpreters**
- **Bytecode and virtual machines**, including how CPython runs your code and how to read it with `dis`
- **Code generation**, **optimization passes**, **LLVM** and **JIT compilers**
- Build along: a complete calculator language (lexer, parser, AST, interpreter, optimizer, bytecode compiler, stack VM) in about 500 lines of Python

---

## 1. How this field got here

In Lesson 7 you met the idea: a **compiler** translates the whole program ahead of time, an **interpreter** runs it as it reads it. This lesson opens the box.

| Year | Milestone |
|---|---|
| 1952 to 1956 | Grace Hopper's A-0 system; Noam Chomsky's hierarchy of grammars, later the theory behind parsing |
| 1957 | **FORTRAN** (John Backus's team at IBM): the first widely used optimizing compiler |
| 1958 to 1960 | **Lisp**: an early interpreter and the first garbage collector; **ALGOL 60** described with **BNF** grammar notation |
| 1970s | Pascal's **p-code** bytecode VM; **Lex** and **Yacc** at Bell Labs |
| 1986 to 1987 | The "Dragon Book" (Aho, Sethi, Ullman); **GCC** (Richard Stallman) |
| 1995 to 1999 | **Java** and the JVM; the HotSpot **JIT** makes bytecode fast |
| 2000 to 2003 | **LLVM** started by Chris Lattner at the University of Illinois |
| 2008 | Google's **V8** JIT-compiles JavaScript |
| 2010s | Swift, Rust and Julia built on LLVM; WebAssembly gives browsers a portable compile target |
| 2020s | ML compilers (XLA, TVM, Triton, `torch.compile`); CPython's specializing interpreter (3.11) and experimental JIT (3.13) |

## 2. The pipeline

Almost every language implementation, from a calculator to GCC, follows the same stages:

```
 "let x = 2 * (3 + 4)"
   |  [ LEXER ]   characters -> tokens
 LET NAME(x) EQUALS NUMBER(2) STAR LPAREN NUMBER(3) PLUS NUMBER(4) RPAREN
   |  [ PARSER ]  tokens -> abstract syntax tree
 Let x ( BinOp * ( Num 2, BinOp + ( Num 3, Num 4 ) ) )
   |  [ SEMANTIC ANALYSIS ]  are names defined? do types match?
   +--> [ INTERPRETER ]  walk the tree, compute values
   +--> [ OPTIMIZER + CODE GENERATOR ]  bytecode or machine code --> [ VM or CPU ]
```

The first half (lexer, parser, analysis) is the **front end**: it understands the language. The second half is the **back end**: it produces something runnable. Between them sits an **intermediate representation (IR)**, here the AST. Keeping front and back ends separate is the most important design idea in compilers, and LLVM (section 10) takes it furthest.

## 3. Lexing: characters into tokens

A **lexer** (scanner, tokenizer) groups characters into **tokens**, the words of the language, dropping spaces and comments. Each token records its kind, text and line number.

```
let area = 3.14159 * r ^ 2   # circle
LET  NAME(area)  EQUALS  NUMBER(3.14159)  STAR  NAME(r)  CARET  NUMBER(2)  NEWLINE
```

The core of our lexer (slightly simplified) is one loop that looks at the current character and decides what kind of token starts there:

```python
while i < len(src):
    ch = src[i]
    if ch in " \t\r":                       # skip spaces
        i += 1
    elif ch.isdigit() or ch == ".":         # a number: eat all digits and dots
        start = i
        while i < len(src) and (src[i].isdigit() or src[i] == "."):
            i += 1
        tokens.append(Token("NUMBER", src[start:i], line))
    elif ch.isalpha() or ch == "_":         # a name, or a keyword like let
        start = i
        while i < len(src) and (src[i].isalnum() or src[i] == "_"):
            i += 1
        word = src[start:i]
        tokens.append(Token(KEYWORDS.get(word, "NAME"), word, line))
    elif ch in SYMBOLS:                     # + - * / ^ ( ) = ...
        tokens.append(Token(SYMBOLS[ch], ch, line))
        i += 1
    else:
        raise CalcError(f"line {line}: unexpected character {ch!r}")
```

Real lexers also handle string escapes, two-character tokens like `>=`, and (in Python) indentation as INDENT and DEDENT tokens. Token patterns are **regular languages**, the simplest level of Chomsky's hierarchy, so tools like Lex build lexers from regular expressions.

## 4. Grammars, precedence and associativity

Tokens are words; a **grammar** says which sequences of words form valid sentences. Grammars are written in **BNF**-like notation: each rule says what a name can be made of.

```
program := stmt (NEWLINE stmt)*
stmt    := 'let' NAME '=' expr | 'print' expr | expr
expr    := term (('+' | '-') term)*
term    := unary (('*' | '/' | '%') unary)*
unary   := '-' unary | power
power   := atom ('^' unary)?
atom    := NUMBER | NAME | NAME '(' args ')' | '(' expr ')'
```

`*` means "zero or more", `?` "optional", `|` "or". This is a **context-free grammar**: unlike regular expressions it can describe nesting, like brackets inside brackets.

The grammar's structure encodes the maths rules:

- **Precedence**: `*` binds tighter than `+`, so `2 + 3 * 4` is 14, not 20. We get this by layering: an `expr` is made of `term`s, so multiplication is grouped first, deeper in the tree.
- **Left associativity**: `10 - 4 - 3` must be `(10 - 4) - 3 = 3`, not `10 - (4 - 3) = 9`. The `( ... )*` loop builds the tree leftwards.
- **Right associativity**: `2 ^ 3 ^ 2` is `2 ^ (3 ^ 2) = 512` in maths. The `power` rule calls back into itself (through `unary`) on the right side, which groups rightwards.
- **Unary minus vs power**: `-2 ^ 2` is `-(2 ^ 2) = -4`, as in maths and Python, because `unary` sits above `power`.

A grammar is **ambiguous** if one input has two possible trees. The naive rule `expr := expr '+' expr | expr '*' expr | NUMBER` is ambiguous for `2 + 3 * 4`; the layered version is not.

## 5. Recursive-descent parsing

A **parser** turns tokens into a tree. The most popular hand-written technique is **recursive descent**: write one function per grammar rule, and have each function call the functions for the rules it contains. GCC's C and C++ front ends, Clang, V8 and CPython's own parser (since 3.9, a PEG parser generated from a grammar) all descend recursively in this way.

```python
def expr(self):                               # expr := term (('+' | '-') term)*
    node = self.term()
    while self.peek().kind in ("PLUS", "MINUS"):
        op = self.advance()
        node = BinOp(op.text, node, self.term(), op.line)   # loop: left-associative
    return node

def term(self):                               # term := unary (('*' | '/' | '%') unary)*
    node = self.unary()
    while self.peek().kind in ("STAR", "SLASH", "PERCENT"):
        op = self.advance()
        node = BinOp(op.text, node, self.unary(), op.line)
    return node

def unary(self):                              # unary := '-' unary | power
    if self.peek().kind == "MINUS":
        self.advance()
        return UnaryOp("-", self.unary())
    return self.power()

def power(self):                              # power := atom ('^' unary)?
    base = self.atom()
    if self.peek().kind == "CARET":
        op = self.advance()
        return BinOp("^", base, self.unary(), op.line)      # recursion: right-associative
    return base

def atom(self):                               # NUMBER | NAME | NAME(args) | ( expr )
    tok = self.peek()
    if tok.kind == "NUMBER":
        self.advance()
        return Num(float(tok.text))
    if tok.kind == "LPAREN":
        self.advance()
        node = self.expr()                    # recursion handles any nesting depth
        self.expect("RPAREN")
        return node
    ...                                       # NAME and function calls: see the file
```

Trace `2 + 3 * 4`: `expr` calls `term`, which calls `unary`, `power`, `atom` and gets `Num 2`. Back in `term`, the next token is `+`, not `*`, so `term` returns `Num 2`. `expr` sees `+`, eats it, and calls `term` again. This `term` gets `Num 3`, sees `*`, eats it, gets `Num 4`, and returns `BinOp(*, 3, 4)`. `expr` builds `BinOp(+, 2, BinOp(*, 3, 4))`. Precedence fell out of which function called which.

**Error messages** come from `expect`: when the token is not what the grammar allows, report it with its line number.

```
$ python3 calc.py -e "(1 + 2"
error: line 1: expected RPAREN, got 'EOF'
```

Other families: **LR parsers**, generated by tools like Yacc and Bison, work bottom-up and handle more grammars but are hard to write by hand; **Pratt parsing** handles precedence with a table of binding powers.

## 6. The AST and semantic analysis

The parser's output is an **abstract syntax tree**: "abstract" because parentheses, semicolons and spaces vanish (their effect is in the tree's shape). Our nodes are small dataclasses:

```python
@dataclass
class BinOp:
    op: str          # + - * / % ^
    left: object
    right: object
    line: int = 0
```

Python shows its own: `ast.dump(ast.parse("x = 2 + 3 * y"))` prints `Assign(... value=BinOp(left=Constant(value=2), op=Add(), right=BinOp(left=Constant(value=3), op=Mult(), right=Name(id='y'))))`, the same shape as ours (some fields trimmed here). Linters, formatters and editor refactoring all work on ASTs.

**Semantic analysis** checks what the grammar cannot: is every variable defined? Does `"hello" * 2.5` make sense? Right number of arguments? Statically typed languages (C, Java, Rust) do **type checking** here with a **symbol table** mapping names to types and scopes. Our calculator, like Python, finds such errors at run time.

## 7. Tree-walking interpreters

The simplest way to run an AST: walk it recursively and compute.

```python
def evaluate(node, env):
    if isinstance(node, Num):
        return node.value
    if isinstance(node, Var):
        if node.name not in env:
            raise CalcError(f"line {node.line}: undefined variable {node.name!r}")
        return env[node.name]
    if isinstance(node, UnaryOp):
        return -evaluate(node.operand, env)
    if isinstance(node, BinOp):               # children first, then combine
        return binop(node.op, evaluate(node.left, env), evaluate(node.right, env), node.line)
    if isinstance(node, Call):
        return call(node.func, [evaluate(a, env) for a in node.args], node.line)
```

`env` is the **environment**, a dictionary from variable names to values. That is all an interpreter is. Early Ruby (before 1.9) and many teaching languages work like this.

The catch is speed. Every step chases pointers between tree nodes scattered in memory (CS Core 4's cache lesson applies), checks node types, and makes recursive calls. A flat list of simple instructions is faster to run, and that leads to bytecode.

## 8. Bytecode and virtual machines

**Bytecode** is a compact, flat list of instructions for an imaginary computer, a **virtual machine (VM)**. Most VMs, including CPython's and the JVM's, are **stack machines**: instructions take their inputs from a stack and push their results back.

To compile an expression for a stack machine, walk the tree in **post-order** (children first, then the operator). For `2 + 3 * 4` that gives `2 3 4 * +`, which is **reverse Polish notation**.

```python
def compile_expr(node, code):
    if isinstance(node, Num):
        code.emit("PUSH_CONST", code.const(node.value))
    elif isinstance(node, Var):
        code.emit("LOAD", code.name(node.name), node.line)
    elif isinstance(node, UnaryOp):
        compile_expr(node.operand, code)
        code.emit("NEG")
    elif isinstance(node, BinOp):
        compile_expr(node.left, code)          # post-order: left, right, then operator
        compile_expr(node.right, code)
        code.emit(OPS[node.op], None, node.line)
```

The VM is a loop that looks a lot like the CPU's fetch-decode-execute cycle from Lesson 2:

```python
while True:
    op, arg, line = code.instructions[pc]      # fetch
    pc += 1
    if op == "PUSH_CONST":                     # decode and execute
        stack.append(code.constants[arg])
    elif op == "STORE":
        env[code.names[arg]] = stack.pop()
    elif op in BIN:                            # ADD SUB MUL DIV MOD POW
        b, a = stack.pop(), stack.pop()        # the right operand is on top
        stack.append(binop(BIN[op], a, b, line))
    elif op == "HALT":
        return result
    ...                                        # LOAD, NEG, CALL, PRINT, RESULT: see the file
```

Run `python3 calc.py -e "let x = 2; x * (3 + 4)" --show --trace` and you see every stage:

```
== bytecode ==
   0  PUSH_CONST 0   (2)
   1  STORE      0   (x)
   2  LOAD       0   (x)
   3  PUSH_CONST 1   (3)
   4  PUSH_CONST 2   (4)
   5  ADD
   6  MUL
   7  RESULT
   8  HALT
== output ==
    0  PUSH_CONST  stack before: []
    1  STORE       stack before: ['2']
    2  LOAD        stack before: []
    3  PUSH_CONST  stack before: ['2']
    4  PUSH_CONST  stack before: ['2', '3']
    5  ADD         stack before: ['2', '3', '4']
    6  MUL         stack before: ['2', '7']
    7  RESULT      stack before: ['14']
    8  HALT        stack before: []
14
```

Bytecode is **compact** (cache-friendly), **fast to dispatch** (no tree pointers or per-node type checks), **portable** (a `.class` or `.pyc` runs wherever the VM runs) and **saveable**, so parsing happens once. Some VMs (Lua, Android's Dalvik) are **register machines** instead, with instructions like `ADD r1, r2, r3`: fewer instructions, each bigger.

### How CPython runs your code

When you run `python3 app.py`:

1. CPython's tokenizer and PEG parser build an AST (the same one `ast.parse` shows).
2. The compiler turns it into a **code object** holding bytecode, constants and names.
3. Imported modules have their bytecode cached as `.pyc` files in `__pycache__`, so the next import skips steps 1 and 2.
4. The **evaluation loop**, a large function written in C, runs the bytecode on a stack, exactly like our VM but with a few hundred opcodes.

Since Python 3.11 the loop is **specializing**: after `BINARY_OP` has run a few times, CPython rewrites it in place into a faster version for the types it saw (say, two ints) and falls back if they change.

The `dis` module shows the bytecode. Output of `dis_demo.py` on Python 3.13:

```python
def area(r):
    return 3.14159 * r ** 2

def seconds():
    return 60 * 60 * 24
```

```
== area(r) ==
 10           RESUME                   0
 11           LOAD_CONST               1 (3.14159)
              LOAD_FAST                0 (r)
              LOAD_CONST               2 (2)
              BINARY_OP                8 (**)
              BINARY_OP                5 (*)
              RETURN_VALUE

== seconds() ==
 13           RESUME                   0
 14           RETURN_CONST             1 (86400)
```

`area` is the same post-order stack code our compiler makes: constant, variable, constant, power, multiply. `seconds` has no multiplication at all: CPython computed `86400` at compile time, the optimization in the next section. (Opcode names vary between Python versions.)

## 9. Code generation and optimization

A compiler targeting real hardware has more work in its back end:

- **Instruction selection**: choose machine instructions for each IR operation (on x86, `x * 8` can become a shift, `x << 3`).
- **Register allocation**: fit thousands of variables into 16 or 31 registers, **spilling** the rest to the stack; a classic method is **graph colouring** (variables alive at the same time can't share a colour, that is, a register).
- **Instruction scheduling**: reorder instructions to avoid pipeline stalls (CS Core 4, section 3).

Before that, the **optimizer** runs a series of **passes**, each a transformation that keeps the program's meaning but makes it faster or smaller:

| Pass | Before | After |
|---|---|---|
| **Constant folding** | `x = 60 * 60 * 24` | `x = 86400` |
| **Constant propagation** | `n = 10; y = n * 2` | `y = 20` |
| **Dead code elimination** | `if False: ...`, or a result never used | removed |
| **Inlining** | call to a tiny function | the function's body pasted in, with no call overhead |
| **Loop-invariant code motion** | `for i in ...: y = k * 2; ...` | compute `k * 2` once, before the loop |
| **Vectorization** | a loop over arrays | SIMD instructions (CS Core 4, section 9) |

Our calculator has the first one. `calc_optimize.py` folds any sub-tree made only of numbers:

```python
def fold(node):
    if isinstance(node, BinOp):
        left, right = fold(node.left), fold(node.right)
        if isinstance(left, Num) and isinstance(right, Num):
            try:
                return Num(binop(node.op, left.value, right.value, node.line))
            except CalcError:
                pass                       # leave 1/0 alone so it still fails at run time
        return BinOp(node.op, left, right, node.line)
    ...
```

```
$ python3 calc.py -e "60*60*24 + x" --show -O
== AST ==
Expr
  BinOp +
    Num 86400
    Var x
```

Notice the `try`: an optimizer must never change behaviour. Folding `1/0` at compile time would turn a run-time error into a compile-time crash. Much of the difficulty of real optimizers is proving that a transformation is safe, especially in C, where **undefined behaviour** (Lesson 5) gives the compiler permission to assume certain things never happen.

Real compilers optimize an IR in **SSA form** (static single assignment: every variable assigned exactly once, `x1 = ...; x2 = x1 + 1`), which makes data flow explicit. GCC and Clang's `-O0` to `-O3` choose how many passes run.

## 10. LLVM: one back end for many languages

Writing an optimizer and code generator for every CPU is enormous work. **LLVM** splits the problem:

```
  C / C++ (Clang) ---\                         /---> x86-64
  Rust -------------- >  LLVM IR  --[passes]-- ----> ARM64
  Swift ------------ /   (SSA form)            \---> RISC-V, WebAssembly, GPUs ...
  Julia, Zig ... ---/
```

A language only needs a front end that emits **LLVM IR**, a typed, SSA-form assembly-like language. It then gets dozens of mature optimization passes and every supported CPU for free. You can see it yourself: `clang -O2 -S -emit-llvm hello.c` writes `hello.ll`, and an add looks like `%3 = add nsw i32 %1, %2`. That is why Rust and Swift produced fast code so quickly.

## 11. JIT compilers: compiling while running

A **JIT (just-in-time) compiler** starts by interpreting, **profiles** which code is hot, and compiles the hot parts to machine code while the program runs. Compiling late, it knows things an ahead-of-time compiler cannot ("only ever called with integers", "this branch is never taken"), generates fast code assuming them behind a cheap **guard**, and **deoptimizes** back to the interpreter if a guard fails.

| System | Language | Notes |
|---|---|---|
| HotSpot | Java and other JVM languages | interprets, then compiles hot methods with increasingly aggressive tiers |
| V8 | JavaScript (Chrome, Node.js) | several tiers, from a bytecode interpreter up to an optimizing compiler |
| PyPy | Python | a **tracing JIT**: records the actual path taken through a hot loop and compiles that trace |
| CPython 3.13 and later | Python | an experimental JIT, off by default, built on the specializing interpreter |
| `torch.compile`, XLA, Triton | neural networks | trace a model's operations and compile fused GPU kernels |

The last row matters for an AI engineer: `torch.compile(model)` captures the graph of tensor operations and **fuses** several into one GPU kernel, so intermediate results never round-trip through slow GPU memory. Same pipeline as this lesson, with tensors instead of numbers.

## 12. How AI is changing it

- **LLMs as front ends.** An assistant turns English into code that a compiler then checks; type checkers catch many model mistakes before they run.
- **ML inside compilers.** Machine learning now makes some decisions that were hand-tuned heuristics, such as when to inline; LLVM has infrastructure for such learned policies.
- **Compilers for AI.** The fastest-growing compiler work is ML compilers: MLIR (a framework for multi-level IRs, from tensor operations down to hardware), XLA, TVM, Triton and every AI chip vendor's toolchain.
- **Translation.** LLMs are being tried for large migrations, such as C to memory-safe Rust or COBOL to Java, with tests and compilers checking the results.
- **Understanding still matters.** When generated code is slow or fails cryptically, knowing what parsers, type checkers and optimizers do lets you debug instead of re-prompting blindly.

---

## Build along

All code is in [code/cs-core/C06-compilers/](../../../code/cs-core/C06-compilers/README.md). Pure Python, nothing to install. Read the files in pipeline order: `calc_lexer.py`, `calc_ast.py`, `calc_parser.py`, `calc_interp.py`, `calc_optimize.py`, `calc_compiler.py`, `calc_vm.py`, then the driver `calc.py`.

```bash
cd code/cs-core/C06-compilers
python3 calc.py example.calc              # tree-walking interpreter
python3 calc.py example.calc --vm -O      # optimize, compile, run on the VM
python3 calc.py -e "2 + 3 * 4" --show --trace
python3 calc.py                           # REPL
python3 test_calc.py                      # the test suite
python3 dis_demo.py                       # compare with CPython's bytecode
```

`example.calc` computes a circle's area from `let r = 7`, folds `60 * 60 * 24`, and checks `-2 ^ 2`, `2 ^ 3 ^ 2`, `sqrt(16) + abs(-3) * max(2, 5)`, `17 % 5` and `(1 + 2) * (3 + 4)`. Output, identical in every mode: `153.93791`, `86400`, `-4`, `512`, `19`, `2`, `21`.

The test suite is the habit to copy. Besides fixed cases, errors and folding, it generates 500 random nested expressions and checks that the tree interpreter, the VM, the optimized VM *and* Python's `eval` agree. Testing two implementations against each other (**differential testing**) catches bugs neither finds alone.

```
12 fixed cases pass (tree interpreter == VM == optimized VM)
500 random expressions agree with Python's own eval
8 error cases give the right message
constant folding: 60 * 60 * 24 compiles to a single PUSH_CONST 86400
ALL TESTS PASS
```

## Key terms

- **Front end / back end / IR / lexer / token / keyword**
- **Grammar / BNF / context-free / regular language / precedence / associativity / ambiguity**
- **Recursive descent / LR parser / Pratt parser / AST / semantic analysis / symbol table**
- **Tree-walking interpreter / environment / bytecode / stack machine / register machine / post-order**
- **Code object / `.pyc` / evaluation loop / `dis` / specializing interpreter**
- **Instruction selection / register allocation / spilling / optimization pass / constant folding / inlining / SSA**
- **LLVM / LLVM IR / JIT / guard / deoptimization / tracing JIT / kernel fusion / differential testing**

## Check yourself

1. Draw the AST for `1 - 2 - 3 * 4` using our grammar. What value does it give, and which grammar rule makes the subtraction left-associative?
2. Write the stack-machine bytecode our compiler produces for `-(a + 2) * b`, and trace the stack through each instruction with `a = 3, b = 4`.
3. Why does a tree-walking interpreter tend to run slower than a bytecode VM for the same language, even when both are written in Python?
4. What can a JIT compiler know that an ahead-of-time compiler cannot, and what does it do when that assumption turns out to be wrong?

## Try this next

1. **Add comparisons and `if`.** Add `<`, `>` and `==` (lower precedence than `+`) and an expression `if c then a else b`. In the VM you will need two new instructions, `JUMP` and `JUMP_IF_FALSE`, and the compiler must **back-patch** the jump targets once it knows where the `else` part starts.
2. **Add user functions.** Support `def sq(x) = x * x` then `sq(5)`. Decide how arguments are passed (a new environment per call in the interpreter, a `CALL_USER` and `RETURN` in the VM) and add tests that recursion like a factorial works.
3. **Measure the speed-up.** Write a calc program that runs a long computation (after task 1, a loop; before it, a very long expression) and time the tree interpreter against the VM with `time.perf_counter`. Then profile both with `python3 -m cProfile calc.py ...` and find where each spends its time.

## Go deeper (MTech / PhD level)

- **Crafting Interpreters** by Robert Nystrom: builds a full language twice, as a tree-walking interpreter in Java and a fast bytecode VM in C, in the same spirit as this lesson but complete with closures, classes and garbage collection. The author publishes the whole book free online.
- **Compilers: Principles, Techniques, and Tools** (the "Dragon Book") by Alfred Aho, Monica Lam, Ravi Sethi and Jeffrey Ullman: the classic theory of lexing, LR parsing, data-flow analysis and optimization.
- **Engineering a Compiler** by Keith Cooper and Linda Torczon: a modern, practical treatment of IRs, SSA, optimization and register allocation.
- **"LLVM: A Compilation Framework for Lifelong Program Analysis and Transformation"** by Chris Lattner and Vikram Adve (2004): the paper that introduced LLVM's design.
- **Types and Programming Languages** by Benjamin Pierce: the standard text on type systems, for when semantic analysis becomes its own field.

**Back to:** [README](../../reference/contents.md)
