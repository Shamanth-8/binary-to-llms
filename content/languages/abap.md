---
name: "ABAP"
year: 1983
by: "SAP"
shelf: "Chips, graphics and special jobs"
typing: "static"
runs: "runs inside SAP systems"
files: ".abap"
books: [T2]
order: 68
---

The language inside SAP, which runs the paperwork of large companies.

## What it is

SAP software handles orders, stock, pay and accounts. ABAP is how companies add their own rules and reports to it. You rarely meet it anywhere else, but SAP is in very many large firms.

> **Real-life example:** The invoice your employer sends may come out of an ABAP program.

## A first taste

```abap
REPORT zhello.

DATA(books) = VALUE string_table( ( `Binary` ) ( `Logic` ) ( `ABAP` ) ).

LOOP AT books INTO DATA(title).
  WRITE: / 'On the shelf:', title.
ENDLOOP.
```

To try it: run it inside an SAP system.

## Good at

- Steady demand in large firms
- Database queries built in
- Long-lived skills

## Watch out for

- Useful only with SAP
- Hard to practise at home

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A report that lists overdue orders.

### Level 2: Confident

- Internal tables
- Database queries
- Classes

### Level 3: Advanced

- Push work into the database
- Unit tests
- Clean core extensions

### Level 4: Master's level

- Very large business systems
- Column stores
- Modernising old code

**A master's-size project:** Move one report's work into the database and explain the change in speed.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [ABAP keyword documentation](https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-US/index.htm) (SAP). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Access path selection in a relational database management system](https://doi.org/10.1145/582095.582099) (Selinger and others, 1979). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
