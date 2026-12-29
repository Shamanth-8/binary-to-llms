---
name: "C#"
year: 2000
by: "Anders Hejlsberg's team at Microsoft"
shelf: "Big general-purpose languages"
typing: "static, strong"
runs: "bytecode on .NET"
files: ".cs"
books: [T4, T2]
order: 12
---

Microsoft's general-purpose language, and the language of the Unity game engine.

## What it is

C# (say "C sharp") began close to Java and then grew its own ideas, such as LINQ for querying any list as if it were a database, and async and await for waiting without freezing. It runs on .NET, which is open source and works on Windows, Linux and Mac.

> **Real-life example:** A very large share of mobile and indie games are made in Unity, whose scripts are written in C#.

## A first taste

```csharp
using System;
using System.Linq;

var books = new[] { "Binary", "Logic", "C#" };
foreach (var title in books.OrderBy(b => b.Length))
{
    Console.WriteLine($"On the shelf: {title}");
}
```

To run it:

```bash
dotnet run
```

## Good at

- Games with Unity
- Windows and web business apps
- Superb editor support

## Watch out for

- Best supported inside Microsoft's own tools
- Many ways to do the same thing

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A text adventure with three rooms.

### Level 2: Confident

- Classes, records and collections
- Query data with LINQ
- Use async and await

### Level 3: Advanced

- Memory and spans
- Source generators
- Profile a service

### Level 4: Master's level

- Query theory behind LINQ
- Runtime internals
- Language design

**A master's-size project:** Write your own LINQ provider for a small data source and compare its queries with hand-written ones.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [LINQ: reconciling object, relations and XML in the .NET framework](https://doi.org/10.1145/1142473.1142552) (Meijer and others, 2006). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/) (Microsoft). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
