---
name: "Visual Basic"
year: 1991
by: "Alan Cooper and Microsoft"
shelf: "Big general-purpose languages"
typing: "static or dynamic"
runs: "bytecode on .NET"
files: ".vb"
books: [M9]
order: 19
---

Drag a button onto a window, then write what happens when it is clicked.

## What it is

Visual Basic let ordinary office workers build Windows programs by drawing the window first. Today it lives on as VB.NET, and a close relative called VBA runs inside Excel and other Office programs.

> **Real-life example:** A surprising number of offices still depend on an Excel sheet full of VBA macros.

## A first taste

```vbnet
Module Hello
    Sub Main()
        Dim books = {"Binary", "Logic", "Visual Basic"}
        For Each title In books
            Console.WriteLine("On the shelf: " & title)
        Next
    End Sub
End Module
```

To run it:

```bash
dotnet run
```

## Good at

- Automating Excel and Office
- Reads almost like English
- Quick Windows forms

## Watch out for

- Few new projects start in it
- Mostly limited to Windows

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** An Excel macro that tidies a messy table.

### Level 2: Confident

- Forms and events
- Classes
- Read and write files

### Level 3: Advanced

- Async code
- Databases
- Move old programs to .NET

### Level 4: Master's level

- Research on end-user programming
- Migration tools
- Event-driven design

**A master's-size project:** Watch office workers automate a task, list where they get stuck and design one improvement.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Visual Basic documentation](https://learn.microsoft.com/en-us/dotnet/visual-basic/) (Microsoft). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Direct Manipulation: A Step Beyond Programming Languages](https://doi.org/10.1109/mc.1983.1654471) (Shneiderman, 1983). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
