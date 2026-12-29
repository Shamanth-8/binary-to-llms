---
name: "Lua"
year: 1993
by: "A team at PUC-Rio in Brazil"
shelf: "Everyday scripting"
typing: "dynamic, strong"
runs: "bytecode in a very small interpreter"
files: ".lua"
books: [T4]
order: 29
---

A tiny language that lives inside other programs.

## What it is

Lua was made in Brazil to add scripting to engineering software. The whole thing is small enough to tuck inside a game or a router, and it has one main data structure, the table, that does the job of lists and dictionaries.

> **Real-life example:** Roblox games are written in Luau, which grew out of Lua, and World of Warcraft add-ons use Lua.

## A first taste

```lua
local books = {"Binary", "Logic", "Lua"}
for number, title in ipairs(books) do
  print(number .. ". " .. title)
end
```

To run it:

```bash
lua hello.lua
```

## Good at

- Game scripting
- Adding scripts to your own program
- Learned in an afternoon

## Watch out for

- Small standard library
- Lists start at 1, which surprises people

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A small game in Roblox or the LÖVE framework.

### Level 2: Confident

- Tables for everything
- Functions as values
- Load modules

### Level 3: Advanced

- Metatables
- Coroutines
- Put Lua inside a C program

### Level 4: Master's level

- Register-based virtual machines
- Tracing compilers
- Language design for embedding

**A master's-size project:** Embed Lua in a small game and measure the cost of crossing between C and Lua.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The evolution of Lua](https://doi.org/10.1145/1238844.1238846) (Ierusalimschy and others, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Programming in Lua* (Ierusalimschy, first published 2003). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [Lua reference manual](https://www.lua.org/manual/) (Lua project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
