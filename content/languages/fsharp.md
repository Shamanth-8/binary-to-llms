---
name: "F#"
year: 2005
by: "Don Syme at Microsoft Research"
shelf: "Functional and logic"
typing: "static, strong, inferred"
runs: "bytecode on .NET"
files: ".fs, .fsx"
books: [C6]
order: 37
---

Functional programming with the whole .NET toolbox.

## What it is

F# takes the ideas of OCaml and puts them on .NET, so it can use any C# library. Its pipe operator lets data flow from step to step in reading order.

> **Real-life example:** Some finance and energy companies use F# for calculations where a wrong unit would be costly.

## A first taste

```fsharp
let books = [ "Binary"; "Logic"; "F#" ]

books
|> List.sortBy String.length
|> List.iter (printfn "On the shelf: %s")
```

To run it:

```bash
dotnet fsi hello.fsx
```

## Good at

- Data and finance modelling
- Units of measure checked by the compiler
- Short, clear code

## Watch out for

- Smaller community than C#
- Fewer examples online

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Load a CSV of expenses and total them by category.

### Level 2: Confident

- Records and unions
- Pipelines
- Options and results

### Level 3: Advanced

- Computation expressions
- Type providers
- Mix with C#

### Level 4: Master's level

- Language history
- Units of measure and types
- Functional design at work

**A master's-size project:** Model one business process so that impossible states cannot be written, and compare it with a C# version.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The early history of F#](https://doi.org/10.1145/3386325) (Syme, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [F# documentation](https://learn.microsoft.com/en-us/dotnet/fsharp/) (Microsoft). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
