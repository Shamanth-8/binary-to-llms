# Code for CS Core 2: Data structures

Python 3 (tested with Python 3.13), standard library only; `pytest` is optional. One C file needs `gcc`.

## Run

```bash
python3 heap.py                # or any .py file below
python3 test_ds.py             # every test, plain asserts
pytest -q                      # same tests with pytest

# the C memory layout demo (build outside the shared folder if you like)
gcc -std=c17 -Wall -Wextra -O0 layout.c -o layout && ./layout
```

## The files

| File | Lesson section | What you should see |
|---|---|---|
| `dynamic_array.py` | 3 | 17 squares, `size 17 capacity 32 element copies 31` |
| `linked_list.py` | 4 | `[1, 2, 3, 4]`, then `[4, 2, 1]` after remove and reverse |
| `stack_queue.py` | 5 | bracket checks True/False, queue order `a b c d e` after growing, deque `1 3 2` |
| `hash_table.py` | 6 | both maps report 6 items, Udupi -> 6, Hubballi -> None after removal |
| `bst.py` | 7 | sorted inorder, preorder, height 3; after deleting 30 still sorted; height 10 for sorted inserts |
| `heap.py` | 8 | heap list `[1, 3, 2, 5, 9, 8]`, pops in sorted order, next task `(1, 'fix prod bug')` |
| `trie.py` | 9 | `['car', 'card', 'care', 'cart']`, `contains('ca')` False |
| `graph.py` | 10 | adjacency list and 5 x 5 matrix for the same graph |
| `union_find.py` | 11 | `0~2: True  0~3: False  groups: 3` |
| `layout.c` | 2, 4 | array addresses 4 bytes apart; 16-byte linked list nodes at scattered addresses (exact addresses change every run) |
| `test_ds.py` | all | `all CS Core 2 tests passed` |

## What was tested

All 9 test functions in `test_ds.py` pass with `python3 test_ds.py` and with `pytest -q` (9 passed). Highlights: 1000 appends with fewer than 2000 element copies; queue order kept across wrap-around and growth; 5,000 random put/get/remove operations on each hash map compared with Python's `dict`; 200 random BST inserts and 100 deletes keeping inorder sorted; 500 random heap pops in sorted order; list and matrix graphs agreeing on every edge; union-find group counts.

`layout.c` compiled with `gcc 13.3 -std=c17 -Wall -Wextra` with no warnings, and ran cleanly under `-fsanitize=address` (no leaks or memory errors).
