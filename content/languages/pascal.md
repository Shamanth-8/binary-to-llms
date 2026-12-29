---
name: "Pascal and Delphi"
year: 1970
by: "Niklaus Wirth"
shelf: "Big general-purpose languages"
typing: "static, strong"
runs: "compiled to machine code"
files: ".pas"
books: [M7]
order: 20
---

A tidy teaching language that grew into a serious tool for desktop apps.

## What it is

Wirth designed Pascal to teach good habits: declare things clearly and structure your program in blocks. Turbo Pascal made it popular on home PCs in the 1980s, and Delphi added visual design in 1995.

> **Real-life example:** Delphi programs still run in many clinics, shops and factories.

## A first taste

```delphi
program Hello;
var
  i: Integer;
begin
  for i := 1 to 3 do
    WriteLn('Book number ', i);
end.
```

To run it:

```bash
fpc hello.pas && ./hello
```

## Good at

- Clear structure for learners
- Fast desktop programs
- Free Pascal and Lazarus are free

## Watch out for

- Few new jobs
- Small modern community

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A quiz that keeps score.

### Level 2: Confident

- Records, sets and units
- Pointers and lists
- Build a window

### Level 3: Advanced

- Classes and generics
- Write a parser
- Database programs

### Level 4: Master's level

- Compiler design in the style of Wirth
- Language simplicity
- Type safety

**A master's-size project:** Write a compiler for a small part of Pascal in Pascal.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Recollections about the development of Pascal](https://doi.org/10.1145/154766.155378) (Wirth, 1993). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Algorithms + Data Structures = Programs* (Wirth, first published 1976). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [Free Pascal documentation](https://www.freepascal.org/docs.html) (Free Pascal team). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
