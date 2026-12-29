---
name: "LaTeX"
year: 1984
by: "Leslie Lamport, on top of Donald Knuth's TeX"
shelf: "Web, documents and formats"
typing: "markup with macros"
runs: "compiled to PDF"
files: ".tex"
books: [C1]
order: 58
---

Beautiful documents, above all when there is maths in them.

## What it is

Knuth was unhappy with how his books were printed, so he wrote TeX. Lamport added simpler commands on top. You describe the structure, and LaTeX handles spacing, numbering and references.

> **Real-life example:** Most maths, physics and computer science papers are written in LaTeX.

## A first taste

```latex
\documentclass{article}
\begin{document}
\section{The library}
The sum of the first $n$ numbers is
\[ \sum_{k=1}^{n} k = \frac{n(n+1)}{2}. \]
\end{document}
```

To run it:

```bash
pdflatex hello.tex
```

## Good at

- Equations
- Theses and papers
- Automatic numbering and references

## Watch out for

- Strange error messages
- Hard to force a custom layout

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Make a one-page document
2. Add headings
3. Write a formula
4. Turn it into a PDF

**Build this first:** Typeset your CV or one page of maths notes.

### Level 2: Confident

- References and figures
- Tables
- Split a long document

### Level 3: Advanced

- Your own commands
- Slides and drawings
- Fix hard layout problems

### Level 4: Master's level

- How TeX breaks lines
- Write a thesis
- Typesetting research

**A master's-size project:** Write a full paper about one of your projects, with references, in the style of a real conference.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Breaking paragraphs into lines](https://doi.org/10.1002/spe.4380111102) (Knuth and others, 1981). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *The TeXbook* (Knuth, first published 1984). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [LaTeX help](https://www.latex-project.org/help/documentation/) (LaTeX project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
