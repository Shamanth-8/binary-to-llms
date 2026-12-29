---
name: "PHP"
year: 1995
by: "Rasmus Lerdorf"
shelf: "Everyday scripting"
typing: "dynamic, gradual"
runs: "interpreted on the server"
files: ".php"
books: [T2]
order: 27
---

Mix a little code into a web page and the server fills in the rest.

## What it is

PHP began as a set of tools for Lerdorf's own home page. The server runs the PHP parts and sends plain HTML to the visitor. Modern PHP has types, good frameworks such as Laravel and much better speed.

> **Real-life example:** WordPress, which runs a large share of the world's websites, is written in PHP.

## A first taste

```php
<?php
$books = ["Binary" => 40, "Logic" => 55, "PHP" => 30];
foreach ($books as $title => $pages) {
    echo "$title has $pages pages\n";
}
```

To run it:

```bash
php hello.php
```

## Good at

- Websites and WordPress
- Cheap hosting everywhere
- Easy to put online

## Watch out for

- Inconsistent function names from its early years
- Old tutorials teach unsafe habits

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A guestbook that saves messages to a database.

### Level 2: Confident

- Forms and sessions
- Safe database queries
- Use Composer packages

### Level 3: Advanced

- A framework such as Laravel or Symfony
- Caching
- Static analysis

### Level 4: Master's level

- How PHP was made fast
- Web security research
- Moving large code to types

**A master's-size project:** Measure one site with and without a compiled cache, and explain where time goes.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The HipHop virtual machine](https://doi.org/10.1145/2660193.2660199) (Adams and others, 2014). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [PHP manual](https://www.php.net/manual/en/) (PHP project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
