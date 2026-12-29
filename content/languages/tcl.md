---
name: "Tcl"
year: 1988
by: "John Ousterhout"
shelf: "Everyday scripting"
typing: "everything is a string"
runs: "interpreted"
files: ".tcl"
books: [M7]
order: 33
---

A simple command language for controlling other tools.

## What it is

Tcl (say "tickle") was made so that every engineering tool could share one scripting language instead of inventing its own. With its partner Tk you can make windows and buttons in a few lines.

> **Real-life example:** Many chip-design programs are still driven by Tcl scripts.

## A first taste

```tcl
set books {Binary Logic Tcl}
foreach title $books {
    puts "On the shelf: $title"
}
```

To run it:

```bash
tclsh hello.tcl
```

## Good at

- Chip design tools
- Small and easy to embed
- Quick windows with Tk

## Watch out for

- Unusual quoting rules
- Rare outside its niches

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A small window with a button that counts clicks.

### Level 2: Confident

- Commands and lists
- Procedures
- Small windows with Tk

### Level 3: Advanced

- Event-driven programs
- Namespaces
- Extend it with C

### Level 4: Master's level

- The case for scripting languages
- Embedding
- Test automation for chips

**A master's-size project:** Repeat a classic comparison of scripting and system languages with today's versions.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Scripting: higher level programming for the 21st Century](https://doi.org/10.1109/2.660187) (Ousterhout, 1998). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Tcl documentation](https://www.tcl-lang.org/man/) (Tcl community). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
