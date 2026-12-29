---
name: "SAS"
year: 1976
by: "Anthony Barr, James Goodnight and colleagues"
shelf: "Data and maths"
typing: "two types: number and text"
runs: "commercial software"
files: ".sas"
books: [T5]
order: 51
---

A long-trusted statistics system for medicine, banks and government.

## What it is

SAS began at North Carolina State University for studying farm data. Programs are built from DATA steps, which prepare tables, and PROC steps, which analyse them. It is commercial and prized for being thoroughly checked.

> **Real-life example:** Drug companies have used SAS for decades to analyse clinical trials.

## A first taste

```sas
data books;
  input title $ pages;
  datalines;
Binary 40
Logic 55
SAS 30
;
run;

proc means data=books mean max;
  var pages;
run;
```

To try it: run it in SAS Studio.

## Good at

- Regulated industries
- Handles very large files
- Long-term stability

## Watch out for

- Paid licence
- Python and R are more common for new work

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Summarise a table of exam marks by class.

### Level 2: Confident

- DATA and PROC steps
- Merge data sets
- Make a report

### Level 3: Advanced

- Macros
- SQL inside SAS
- Check results twice

### Level 4: Master's level

- Clinical trial statistics
- Mixed models
- Validation

**A master's-size project:** Repeat one analysis in SAS and R on public data and explain every difference in the numbers.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [SAS documentation](https://documentation.sas.com/) (SAS Institute). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Why Most Published Research Findings Are False](https://doi.org/10.1371/journal.pmed.0020124) (Ioannidis, 2005). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
