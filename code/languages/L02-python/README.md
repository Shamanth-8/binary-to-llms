# Code for Language 2: Python in depth

You need Python 3.10 or newer (tested here with CPython 3.13.18 on Linux). The numbered scripts use only the standard library, except `08_performance.py`, which uses NumPy if it is installed and skips that part if not, and `09_call_c.py`, which needs a C compiler (Lesson 5).

## Run the examples

```bash
python3 01_bytecode.py
python3 02_data_model.py
# ... and so on
```

| File | Topic | What you should see |
|---|---|---|
| `01_bytecode.py` | CPython bytecode with `dis` | `LOAD_FAST`, `BINARY_OP`, `CALL`, `RETURN_VALUE` (exact names differ between Python versions) |
| `02_data_model.py` | objects, references, mutability, the mutable default trap, `is` vs `==` | `bad:  ['apple', 'mango'] ['apple', 'mango']` then `good: ['apple'] ['mango']` |
| `03_functions.py` | first-class functions, `*args`/`**kwargs`, closures, decorators, `lru_cache` | `c1: 1 2 3 \| c2: 1`, `ok on try 3`, `fib(80) = 23416728348467685` |
| `04_generators.py` | iterator protocol, generators, laziness, `yield from`, comprehensions | `list: 8,448,728 bytes, generator: 200 bytes` (sizes vary slightly by version) |
| `05_context_managers.py` | `with`, `__enter__`/`__exit__`, `@contextmanager`, `suppress` | `exception still reached us, and __exit__ ran first` |
| `06_classes.py` | dunder methods, properties, inheritance and MRO, dataclasses, `Protocol` | `Money(25050) \| Rs 250.50 \| Rs 260.50 ...` |
| `07_concurrency.py` | threads vs processes vs asyncio for CPU and I/O work | on 4 cores here: CPU plain 0.64 s, threads 0.57 s, processes 0.15 s; I/O plain 4.00 s, threads and asyncio 0.20 s |
| `08_performance.py` | `cProfile`, fixing hot spots, NumPy vectorisation | `dedupe` takes most of the time; fast version about 20x quicker; NumPy about 10x quicker than the loop |
| `09_call_c.py` + `fastsum.c` | dropping to C with `ctypes` | first build: `gcc -O2 -shared -fPIC fastsum.c -o libfastsum.so` (macOS: `clang -O2 -shared fastsum.c -o libfastsum.dylib`), then `python3 09_call_c.py`: same answer, C about 60x faster here |

## Build-along project: `logscope/`

A log analyser packaged as a real library with `pyproject.toml`, a command-line entry point, type hints checked by mypy in strict mode, an asyncio part, and pytest tests.

```bash
cd logscope
python3 -m venv .venv
source .venv/bin/activate            # Windows: .venv\Scripts\activate
pip install -e ".[dev]"              # installs logscope plus pytest and mypy
pytest                               # 16 tests
mypy                                 # strict type check of src/
logscope summary samples/app.log samples/worker.log
logscope errors samples/app.log --level WARN
logscope summary samples/*.log --json
python -m logscope summary samples/app.log
```

With uv instead of pip: `uv venv && uv pip install -e ".[dev]"`.

| File | What it holds |
|---|---|
| `pyproject.toml` | package metadata, the `logscope` command, pytest and mypy settings |
| `src/logscope/parser.py` | `Level` enum, a regex, a frozen dataclass `LogRecord`, `parse_lines` generator |
| `src/logscope/stats.py` | `Summary` dataclass with `Counter`s, `summarize`, `filter_records`, `merge` |
| `src/logscope/aio.py` | reads many files concurrently with `asyncio.gather`, `asyncio.to_thread` and a `Semaphore` |
| `src/logscope/cli.py` | `argparse` subcommands, table or JSON output, exit codes |
| `src/logscope/__main__.py` | makes `python -m logscope` work |
| `tests/` | 16 pytest tests: fixtures, `parametrize`, `capsys`, `tmp_path` |

## What was tested here

- All nine scripts ran with `python3 -I` in a copy of this folder; outputs above are from those runs.
- `logscope`: in a throwaway virtual environment under `/tmp`, `pytest` passed 16 of 16 tests (pytest 9.2), `mypy --strict` reported no issues, `pip install .` created the `logscope` command, and the `summary`, `errors`, `--json` and `python -m logscope` commands all ran.

## Not tested here

- The free-threaded ("no GIL") CPython build: only the normal build was available, so the lesson describes it without a demo run. `07_concurrency.py` prints whether the GIL is on, so you can run it on a `python3.13t` or `python3.14t` build yourself and compare the thread timings.
- `09_call_c.py` was tested on Linux only; the macOS build line was not run. Windows needs a `.dll` built with MSVC or MinGW and a one-line change to the library name.
