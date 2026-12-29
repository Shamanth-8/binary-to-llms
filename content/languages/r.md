---
name: "R"
year: 1993
by: "Ross Ihaka and Robert Gentleman"
shelf: "Data and maths"
typing: "dynamic"
runs: "interpreted"
files: ".R"
books: [T5]
order: 47
---

A language made by statisticians for working with data.

## What it is

R treats a whole column of numbers as one thing, so x * 2 doubles every value. Thousands of free packages cover almost every statistical method, and its charts are good enough for scientific journals.

> **Real-life example:** Health researchers use R to check whether a treatment really worked and to draw the charts in their papers.

## A first taste

```r
pages <- c(Binary = 40, Logic = 55, R = 30)
print(mean(pages))
print(pages[pages > 35])
barplot(pages, main = "Pages per book")
```

To run it:

```bash
Rscript hello.R
```

## Good at

- Statistics and charts
- Research and medicine
- New methods often appear here early

## Watch out for

- Quirks that surprise programmers
- Less suited to building apps

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Chart a year of temperatures from your city.

### Level 2: Confident

- Data frames
- Charts with ggplot2
- Read messy files

### Level 3: Advanced

- Statistical models
- Write a package
- Reports that rebuild themselves

### Level 4: Master's level

- Statistical computing
- Bayesian models
- Simulation studies

**A master's-size project:** Reproduce the analysis of a published paper and share a report that anyone can re-run.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [R: A Language for Data Analysis and Graphics](https://doi.org/10.1080/10618600.1996.10474713) (Ihaka and others, 1996). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Tidy Data](https://doi.org/10.18637/jss.v059.i10) (Wickham, 2014). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [R for Data Science](https://r4ds.hadley.nz/) (Wickham and Grolemund). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
