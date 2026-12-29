# CS Core 6 code: a complete calculator language

Code for [CS Core 6: How compilers and interpreters work](../../../content/books/cs-core/C06-compilers-and-interpreters.md).
Pure Python 3.10+, no packages to install, nothing touches the network.

The language, "calc", has numbers, variables (`let x = ...`), `print`, the operators
`+ - * / % ^` with the usual precedence, unary minus, parentheses, the built-in functions
`sqrt`, `abs`, `min`, `max`, `#` comments, and statements separated by newlines or `;`.

## Files, in pipeline order

| File | Stage | What it does |
|---|---|---|
| `calc_lexer.py` | 1. lexing | source text to a list of tokens |
| `calc_ast.py` | | the AST node classes and a tree printer |
| `calc_parser.py` | 2. parsing | recursive-descent parser: tokens to AST, with the grammar in its docstring |
| `calc_interp.py` | 3a. interpreting | tree-walking interpreter: evaluates the AST directly |
| `calc_optimize.py` | optimizing | constant folding pass on the AST |
| `calc_compiler.py` | 3b. code generation | compiles the AST to bytecode for a stack machine |
| `calc_vm.py` | 4. execution | the virtual machine that runs the bytecode |
| `calc.py` | driver | command-line tool and REPL |
| `example.calc` | | a sample program |
| `test_calc.py` | tests | fixed cases, 500 random expressions, error messages, folding |
| `dis_demo.py` | | shows CPython's own bytecode for comparison |

## Run it

```bash
python3 calc.py example.calc                     # tree-walking interpreter
python3 calc.py example.calc --vm                # compile to bytecode, run on the VM
python3 calc.py example.calc --vm -O             # same, with constant folding
python3 calc.py -e "2 + 3 * 4" --show --trace    # tokens, AST, bytecode, and a VM trace
python3 calc.py                                  # REPL (type quit to leave)
python3 calc.py --vm                             # REPL running on the VM
python3 test_calc.py                             # all tests
python3 dis_demo.py                              # CPython's bytecode
```

## What was tested (27 Dec 2026, Python 3.13.18)

- `python3 test_calc.py` prints `ALL TESTS PASS`: 12 fixed cases where the tree interpreter, the VM and
  the optimized VM all agree with the expected value; 500 random nested expressions that match Python's
  own `eval`; 8 error cases (incomplete expression, bad `let`, division by zero, undefined variable,
  bad character, unknown function, missing `)`, two values in a row) with the right message; and a
  check that `60 * 60 * 24` folds to a single constant.
- `example.calc` prints `153.93791, 86400, -4, 512, 19, 2, 21` in both interpreter and VM modes,
  with and without `-O`.
- The REPL was driven through a pipe: variables persist between lines, errors are reported without
  quitting.
- `dis_demo.py` ran on Python 3.13; the opcode names in the lesson come from that run. Other Python
  versions print different opcode names (3.11 and 3.12 changed many), which is expected.
