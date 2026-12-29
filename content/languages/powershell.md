---
name: "PowerShell"
year: 2006
by: "Jeffrey Snover at Microsoft"
shelf: "Everyday scripting"
typing: "dynamic"
runs: "runs on .NET"
files: ".ps1"
books: [T9]
order: 31
---

A shell that passes real objects between commands instead of plain text.

## What it is

In most shells, programs swap text and you cut out the part you need. PowerShell commands hand over whole objects with named properties, so you just ask for the property. It now runs on Windows, Linux and Mac.

> **Real-life example:** IT departments use PowerShell to set up hundreds of staff accounts in one go.

## A first taste

```powershell
$books = "Binary", "Logic", "PowerShell"
$books | Sort-Object Length | ForEach-Object {
    Write-Output "On the shelf: $_"
}
```

To run it:

```bash
pwsh hello.ps1
```

## Good at

- Managing Windows and Azure
- Consistent command names
- No text cutting needed

## Watch out for

- Longer commands than Bash
- Less common on Linux

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** List the ten largest files in a folder.

### Level 2: Confident

- Pass objects through a pipe
- Filter and sort
- Write functions with help

### Level 3: Advanced

- Remote machines
- Modules and tests
- Secure scripts

### Level 4: Master's level

- Configuration as code
- Automation security
- Shell design

**A master's-size project:** Automate one admin task safely, with tests and a dry run, and measure the time and mistakes saved.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [PowerShell documentation](https://learn.microsoft.com/en-us/powershell/) (Microsoft). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Executable formal semantics for the POSIX shell](https://doi.org/10.1145/3371111) (Greenberg and others, 2020). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
