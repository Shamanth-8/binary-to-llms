---
name: "Ruby"
year: 1995
by: "Yukihiro Matsumoto"
shelf: "Everyday scripting"
typing: "dynamic, strong"
runs: "interpreted"
files: ".rb"
books: [T2]
order: 26
---

A language designed to make programmers happy.

## What it is

Matsumoto wanted code that felt natural to people first. Everything is an object, so even a number can be asked to do something: 3.times. The Ruby on Rails framework let small teams build web apps very quickly.

> **Real-life example:** GitHub and Shopify were built with Ruby on Rails.

## A first taste

```ruby
books = %w[Binary Logic Ruby]
books.each.with_index(1) { |title, n| puts "#{n}. #{title}" }
3.times { print "read " }
puts
```

To run it:

```bash
ruby hello.rb
```

## Good at

- Web apps with Rails
- Beautiful, short code
- Quick to try ideas

## Watch out for

- Slower than compiled languages
- Less used outside the web

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A blog in Rails with posts and comments.

### Level 2: Confident

- Blocks and iterators
- Classes and modules
- Write tests

### Level 3: Advanced

- Metaprogramming
- Rails in depth
- Profile a slow page

### Level 4: Master's level

- Just-in-time compilers for Ruby
- Types for dynamic languages
- Domain languages

**A master's-size project:** Design a small language inside Ruby, then test whether newcomers can read it.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Ruby documentation](https://www.ruby-lang.org/en/documentation/) (Ruby project). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Tracing the meta-level: PyPy's tracing JIT compiler](https://doi.org/10.1145/1565824.1565827) (Bolz and others, 2009). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
3. *Metaprogramming Ruby* (Perrotta, first published 2010). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
