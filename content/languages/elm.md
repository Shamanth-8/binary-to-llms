---
name: "Elm"
year: 2012
by: "Evan Czaplicki"
shelf: "Functional and logic"
typing: "static, strong, inferred"
runs: "translated to JavaScript"
files: ".elm"
books: [T1]
order: 44
---

Web pages with almost no crashes and famously kind error messages.

## What it is

Elm is a small functional language for the browser. Every program has the same three parts: the current state, how it changes and how it looks. That pattern inspired Redux, a popular JavaScript library.

> **Real-life example:** Some companies use Elm for complicated forms where a crash would lose a customer's work.

## A first taste

```elm
module Main exposing (main)

import Html exposing (li, text, ul)

main =
    ul [] (List.map (\title -> li [] [ text title ]) [ "Binary", "Logic", "Elm" ])
```

To run it:

```bash
elm reactor
```

## Good at

- Friendly error messages
- Very dependable web pages
- A great first functional language

## Watch out for

- Few official updates in recent years
- Working with JavaScript libraries takes effort

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A page with plus and minus buttons that change a number.

### Level 2: Confident

- Model, update and view
- Handle missing values
- Fetch data

### Level 3: Advanced

- Decoders
- Large app structure
- Talk to JavaScript

### Level 4: Master's level

- Functional reactive programming
- Error message research
- Language simplicity

**A master's-size project:** Build the same small app in Elm and JavaScript and count the errors met at run time.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Asynchronous functional reactive programming for GUIs](https://doi.org/10.1145/2491956.2462161) (Czaplicki and others, 2013). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Elm guide](https://guide.elm-lang.org/) (Elm project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
