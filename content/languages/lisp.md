---
name: "Lisp (Common Lisp)"
year: 1958
by: "John McCarthy"
shelf: "Functional and logic"
typing: "dynamic, strong"
runs: "interactive compiler"
files: ".lisp"
books: [M14]
order: 41
---

One of the oldest languages still in use, where code and data have the same shape.

## What it is

McCarthy designed Lisp for early AI research. A program is a list in brackets, and since programs are lists, a program can write other programs. Automatic memory clean-up and the if expression both came from Lisp.

> **Real-life example:** Early AI labs ran on Lisp, and the Emacs text editor is still customised in a Lisp dialect.

## A first taste

```lisp
(defun greet (title)
  (format t "On the shelf: ~a~%" title))

(mapc #'greet '("Binary" "Logic" "Lisp"))
```

To run it:

```bash
sbcl --script hello.lisp
```

## Good at

- Extending the language itself
- Exploring ideas live
- Understanding where many ideas came from

## Watch out for

- Brackets put beginners off
- Few jobs

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Write a macro that repeats a block three times.

### Level 2: Confident

- Lists and recursion
- Functions as values
- Work at the REPL

### Level 3: Advanced

- Macros
- The object system
- Conditions and restarts

### Level 4: Master's level

- Write a Lisp in Lisp
- Program synthesis history
- Metaprogramming theory

**A master's-size project:** Write a Lisp interpreter, then a compiler for it, and compare their speed.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Recursive functions of symbolic expressions and their computation by machine, Part I](https://doi.org/10.1145/367177.367199) (McCarthy, 1960). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Practical Common Lisp* (Seibel, first published 2005). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
