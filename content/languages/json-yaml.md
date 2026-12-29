---
name: "JSON and YAML"
year: 2001
by: "Douglas Crockford (JSON); Clark Evans and others (YAML)"
shelf: "Web, documents and formats"
typing: "data, not programming"
runs: "read by other programs"
files: ".json, .yaml"
books: [T2]
order: 59
---

Two plain-text ways for programs to write down data.

## What it is

JSON uses the brackets and quotes of JavaScript and is what most web services send each other. YAML uses indentation instead, which is nicer for people, so it is popular for settings files.

> **Real-life example:** When a weather app updates, it is probably reading a small JSON message from a server.

## A first taste

```json
{
  "floor": 2,
  "name": "Programming languages",
  "open": true,
  "books": ["Python", "Rust", "SQL"]
}
```

To run it:

```bash
python3 -m json.tool books.json
```

## Good at

- Readable by people and programs
- Supported by every language
- Good for settings and messages

## Watch out for

- JSON has no comments
- YAML breaks when the spaces are wrong

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Read a small file aloud
2. Write a list of things
3. Nest one object in another
4. Check it with a validator

**Build this first:** Save a list of your books as JSON and read it from a program.

### Level 2: Confident

- Load it in a program
- Choose clear names
- Avoid the surprises of YAML

### Level 3: Advanced

- Describe data with a schema
- Change a format without breaking users
- Handle hostile input

### Level 4: Master's level

- Theory of schemas
- Binary formats
- Data exchange

**A master's-size project:** Compare three data formats for size, speed and mistakes on the same real data.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Foundations of JSON Schema](https://doi.org/10.1145/2872427.2883029) (Pezoa and others, 2016). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [JSON specification](https://www.rfc-editor.org/rfc/rfc8259) (IETF). Official or free guide. Read its contents page first, then keep it open while you work.
3. [YAML specification](https://yaml.org/spec/1.2.2/) (YAML team). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
