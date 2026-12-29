---
name: "Perl"
year: 1987
by: "Larry Wall"
shelf: "Everyday scripting"
typing: "dynamic"
runs: "interpreted"
files: ".pl"
books: [M7]
order: 28
---

The text-processing workhorse of early web and Unix work.

## What it is

Wall, who had trained as a linguist, built Perl to pull reports out of messy text. Its motto is that there is more than one way to do it. Pattern matching with regular expressions is built right into the language.

> **Real-life example:** Many early interactive websites ran on Perl, and system administrators and genetics labs still use it.

## A first taste

```perl
use strict;
use warnings;

my $text = "Binary 1936, Transistor 1947, Web 1991";
while ($text =~ /(\w+) (\d{4})/g) {
    print "$2: $1\n";
}
```

To run it:

```bash
perl hello.pl
```

## Good at

- Searching and rewriting text
- Quick one-line tools
- Comes with most Unix systems

## Watch out for

- Can be hard to read later
- Fewer new projects

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Find every email address in a text file.

### Level 2: Confident

- Hashes and regular expressions
- Read messy files
- Use CPAN modules

### Level 3: Advanced

- References and modules
- Tests
- Rescue old scripts

### Level 4: Master's level

- Text processing theory
- Language culture
- Program comprehension

**A master's-size project:** Clean one large messy text collection and publish the steps so others can repeat them.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Regular expression search algorithm](https://doi.org/10.1145/363347.363387) (Thompson, 1968). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Programming Perl* (Wall, first published 1991). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [Perl documentation](https://perldoc.perl.org/) (Perl project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
