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

This page is a complete course. You need no other page and no earlier knowledge. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Run your first program

1. Install the **.NET SDK** from dotnet.microsoft.com. It works on Windows, Mac and Linux.
2. Open a terminal and type these three lines. They make a project folder, enter it and run it.

```bash
dotnet new console -o Hello
cd Hello
dotnet run
```

3. Open `Program.cs` in any editor. Replace what is there with this line, save, and type `dotnet run` again.

```csharp
Console.WriteLine("Hello");
```
```text
Hello
```

`Console.WriteLine` shows a line of text. The quotes say "this is text", and the semicolon ends the instruction. Each example on this page is a complete `Program.cs`.

#### Values and names

A **variable** is a named box for a value. Each box has a **type** that never changes. `var` means "work out the type from the value".

> **Real-life example:** A form has a box marked "Age" and one marked "Name". Nobody lets you write your name in the age box. C# checks this before the program runs.

```csharp
int price = 40;
decimal rate = 0.18m;
string name = "Asha";
bool member = true;
var total = price * 3;
price = 99;
Console.WriteLine($"{name} pays {total}, member: {member}, rate {rate}");
Console.WriteLine($"{7 / 2} and {7 / 2.0}");
```
```text
Asha pays 120, member: True, rate 0.18
3 and 3.5
```

`int` is a whole number, `double` a decimal, `decimal` (with an `m`) an exact decimal for money, `string` text, `bool` true or false. A `$` before the quotes lets you put values in curly brackets.

**Predict:** `total` was worked out before `price` became 99. What is `total` now? *(Answer: still 120. Instructions run once, from top to bottom, and nothing is recalculated.)*

#### Choices and loops

```csharp
int[] marks = [35, 72, 95];
foreach (var m in marks)
{
    if (m >= 90)
    {
        Console.WriteLine($"{m} excellent");
    }
    else if (m >= 50)
    {
        Console.WriteLine($"{m} pass");
    }
    else
    {
        Console.WriteLine($"{m} try again");
    }
}
for (int i = 3; i > 0; i--) Console.Write($"{i} ");
Console.WriteLine("go");
```
```text
35 try again
72 pass
95 excellent
3 2 1 go
```

`foreach` walks through a collection. The `for` line has three parts: start, continue while, step. Compare with `==`. Join tests with `&&` (and), `||` (or), `!` (not).

**Predict:** if you test `m >= 50` first, what does 95 print? *(Answer: "pass". The first true branch wins.)*

#### Methods

A **method** is a named piece of work. State the type of what goes in and of what comes out.

```csharp
decimal WithTax(decimal price, decimal rate = 0.18m) => price * (1 + rate);

void Greet(string who)
{
    Console.WriteLine($"Hi {who}");
}

Greet("Ravi");
Console.WriteLine(WithTax(100));
Console.WriteLine(WithTax(100, rate: 0.05m));
```
```text
Hi Ravi
118.00
105.00
```

`void` means "gives nothing back". `=>` is short for a body with one `return`.

#### Lists and dictionaries

```csharp
var fruits = new List<string> { "mango", "apple" };
fruits.Add("banana");
Console.WriteLine($"{fruits[0]} {fruits[^1]} {fruits.Count}");

var stock = new Dictionary<string, int> { ["mango"] = 12 };
stock["apple"] = 0;
if (stock.TryGetValue("grape", out var amount)) Console.WriteLine(amount);
else Console.WriteLine("no grapes");
```
```text
mango banana 3
no grapes
```

Counting starts at 0, and `^1` means "first from the end". `stock["grape"]` would throw a `KeyNotFoundException`, so ask with `TryGetValue`.

#### Nothing, and the question mark

`null` means "no value". With nullable checking on (the default in new projects), `string` promises there is text and `string?` admits there may be none. The compiler warns you if you forget to check.

```csharp
string? nickname = null;
Console.WriteLine(nickname?.Length ?? 0);
Console.WriteLine(nickname ?? "no nickname");
```
```text
0
no nickname
```

`?.` stops if the left side is null, and `??` supplies something else.

**Predict:** what does `nickname.Length` do? *(Answer: the compiler warns you, and if you run it anyway, you get a `NullReferenceException`.)*

**You are ready for level 2 when** you can write, without looking, a method that takes a list of numbers and returns the largest.

### Level 2: Confident

#### Classes and records

A **class** joins data with the methods that guard it. A **record** is for plain data and compares by content.

```csharp
var a = new Account("Asha");
a.Deposit(500);
Console.WriteLine($"{a.Owner} {a.Balance}");

var p = new Point(1, 2);
Console.WriteLine($"{p == new Point(1, 2)} {p with { Y = 9 }}");

class Account(string owner)
{
    public string Owner { get; } = owner;
    public decimal Balance { get; private set; }

    public void Deposit(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        Balance += amount;
    }
}

record Point(int X, int Y);
```
```text
Asha 500
True Point { X = 1, Y = 9 }
```

`Balance { get; private set; }` is a **property**: anyone may read it, only the class may change it. `with` makes a changed copy.

#### Ask questions with LINQ

**LINQ** is a set of methods that work on any collection, much like a database query.

```csharp
var sales = new[] { (Item: "pen", Qty: 3, Price: 10), (Item: "book", Qty: 1, Price: 250), (Item: "pen", Qty: 2, Price: 10) };

var totals = sales
    .GroupBy(s => s.Item)
    .Select(g => new { Item = g.Key, Total = g.Sum(s => s.Qty * s.Price) })
    .OrderByDescending(x => x.Total);

foreach (var t in totals) Console.WriteLine($"{t.Item}: {t.Total}");
```
```text
book: 250
pen: 50
```

`Where` keeps some, `Select` changes each, `GroupBy` makes piles. `s => s.Item` is a **lambda**, a small function without a name.

**Predict:** you build a query over a list, then add an item to the list, then loop over the query. Is the new item included? *(Answer: yes. A query is only a description and runs when you loop. Add `.ToList()` to take a snapshot.)*

#### Waiting without freezing

`await` pauses one method until something slow is done, and gives the thread back in the meantime. That is how an app stays responsive while it downloads.

> **Real-life example:** You put a load in the washing machine and go cooking. You do not stand in front of it for an hour.

```csharp
async Task<string> Cook(string dish, int ms)
{
    await Task.Delay(ms);
    return $"{dish} ready";
}

var tea = Cook("tea", 20);
var rice = Cook("rice", 40);
string[] done = await Task.WhenAll(rice, tea);
Console.WriteLine(string.Join(", ", done));
```
```text
rice ready, tea ready
```

Both started before either was awaited, so the total is about 40 ms and not 60. `WhenAll` keeps the order you gave. Avoid `.Result` and `.Wait()`: they block the thread and can lock up an app with windows.

#### Errors, files and tests

```csharp
var path = Path.GetTempFileName();
File.WriteAllLines(path, ["72", "absent", "95"]);
var sum = 0;
foreach (var line in File.ReadLines(path))
{
    if (int.TryParse(line, out var n)) sum += n;
    else Console.WriteLine($"Skipped: {line}");
}
Console.WriteLine(sum);
```
```text
Skipped: absent
167
```

For bad input that you expect, use the `Try` methods. Use `try` and `catch` for what you cannot prevent, such as a full disk. Put `using` before things that must be closed: `using var file = File.OpenRead(path);` closes it at the end of the block. `dotnet new xunit` makes a test project, and `dotnet test` runs it.

### Level 3: Advanced

#### Values and references

A `class` lives on the heap, and variables hold a reference to it. A `struct` is the value itself and is copied on each assignment.

```csharp
var c1 = new C(); var c2 = c1; c2.N = 5;
var s1 = new S(); var s2 = s1; s2.N = 5;
Console.WriteLine($"{c1.N} {s1.N}");

class C { public int N; }
struct S { public int N; }
```
```text
5 0
```

Small structs avoid work for the garbage collector. Large ones cost time to copy. Make them `readonly struct`, and a whole group of surprises disappears.

#### Spans

A `Span<T>` is a window onto memory that already exists: part of an array, a string or the stack. Cutting text into spans creates no new strings.

```csharp
ReadOnlySpan<char> line = "2026-03-15";
int year = int.Parse(line[..4]);
int day = int.Parse(line[^2..]);
Console.WriteLine(year + day);
```
```text
2041
```

A span may only live on the stack, so it cannot be a field of a class or survive an `await`. The compiler enforces this: otherwise the window could outlive what it looks at.

#### Threads and shared data

`count++` is three steps, so two threads can lose an update. Protect shared data with `lock`, or use `Interlocked` for one number.

```csharp
int count = 0;
Parallel.For(0, 100_000, _ => Interlocked.Increment(ref count));
Console.WriteLine(count);
```
```text
100000
```

`async` is about waiting, `Parallel` is about calculating on several cores. Do not mix them up. You cannot `await` inside a `lock`: use `SemaphoreSlim` there.

#### Measure

Use BenchmarkDotNet for small pieces and `dotnet-trace` or `dotnet-counters` for a running service. Always measure a Release build. Look at allocations first: less garbage is often the easiest win. Source generators, which write code while compiling, can replace slow reflection, for example in JSON.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### The theory behind LINQ

`Select`, `Where` and `SelectMany` are not a random set. They are the operations of a **monad**, a structure from category theory that Haskell uses for the same purpose. If a type has a well-behaved `SelectMany`, the `from ... select` syntax works on it, even if it is not a collection. The laws matter in practice: they are what allows a query to be rearranged without changing its answer.

The second idea is the **expression tree**. If a lambda is assigned to `Expression<Func<...>>`, the compiler keeps it as data instead of compiling it:

```csharp
using System.Linq.Expressions;

Expression<Func<int, bool>> big = n => n > 10;
var body = (BinaryExpression)big.Body;
Console.WriteLine($"{body.NodeType} {body.Right}");
Console.WriteLine(big.Compile()(12));
```
```text
GreaterThan 10
True
```

A library can read that tree and write SQL from it. So one query text can run in memory or on a database server. The 2006 paper on the reading list presents this joining of worlds. Its weak spot is that not every C# expression has an SQL meaning, and you learn that only while running.

#### What await becomes

The compiler turns an `async` method into a **state machine**: a struct with one numbered state per `await` and the local variables as fields. If the awaited work is already finished, it simply goes on, with no allocation. If not, the struct moves to the heap, and the rest is registered as a callback. This explains the costs, and why `ValueTask` exists. Other languages chose differently: Go and Java have cheap threads and need no `async` marks at all. Compare what each choice does to libraries, stack traces and beginners.

#### The runtime

The JIT compiles each method quickly first and again, better, when it is hot. With **dynamic PGO** the first version collects a profile, for example which class usually stands behind an interface call, and the second version inlines a guess with a check. Generics are kept at run time, unlike in Java: `List<int>` has its own machine code and stores plain ints. All reference types share one version.

#### Open questions to work on

- Which expressions in real programs cannot be translated to SQL, and could the compiler warn about them?
- What does marking code `async` cost a large project, in speed and in people's time?
- Could escape analysis make most hand-written structs and spans unnecessary?

**A master's-size project:** Write your own LINQ provider for a small data source and compare its queries with hand-written ones. State which subset of queries you support, and prove or test that the result always equals LINQ in memory.

## Project: a quiz game, step by step

You will build a quiz that mixes its questions, keeps score and explains mistakes. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: one question.** It has a text, some choices, and the right one. How do you store which choice is right, so that mixing the choices later cannot break it?

<details><summary>Show step 1</summary>

```csharp
var q = new Question("2 + 2?", "4", ["3", "5"]);
Console.WriteLine($"{q.Text} {q.IsRight("4")} {q.IsRight("5")}");

record Question(string Text, string Answer, string[] Wrong)
{
    public bool IsRight(string reply) => reply == Answer;
}
```
```text
2 + 2? True False
```

Keep the answer itself, not its position.

</details>

**Step 2: mix the choices.** Shuffle them, but in a way you can test. What makes a random order repeatable?

<details><summary>Show step 2</summary>

```csharp
string[] Shuffled(Random random, params string[] items)
{
    var copy = items.ToArray();
    random.Shuffle(copy);
    return copy;
}
var one = Shuffled(new Random(7), "a", "b", "c", "d");
var two = Shuffled(new Random(7), "a", "b", "c", "d");
Console.WriteLine(one.SequenceEqual(two));
```
```text
True
```

The same seed (7) gives the same order. Pass the `Random` in, and a test can choose the seed.

</details>

**Step 3: keep people out of the logic.** If the game calls `Console.ReadLine` itself, a test would have to type. What can you pass in instead?

<details><summary>Show the whole program</summary>

```csharp
var questions = new List<Question>
{
    new("What does int hold?", "a whole number", ["text", "yes or no"]),
    new("Where does counting start?", "at 0", ["at 1", "at -1"]),
    new("What does null mean?", "no value", ["zero", "an error"]),
};

// A person at the keyboard, or a robot for the demo.
Func<Question, string[], string> ask = args.Contains("play") ? AskPerson
    : (q, choices) => q.Text.StartsWith("Where") ? "at 1" : q.Answer;

var result = new Game(questions, new Random()).Play(ask);
Console.WriteLine($"Score: {result.Score} of {questions.Count}");
foreach (var (question, reply) in result.Mistakes)
    Console.WriteLine($"  {question.Text} You said {reply}. It is {question.Answer}.");

static string AskPerson(Question q, string[] choices)
{
    Console.WriteLine(q.Text);
    for (var i = 0; i < choices.Length; i++) Console.WriteLine($"  {i + 1}. {choices[i]}");
    while (true)
    {
        Console.Write("Number: ");
        if (int.TryParse(Console.ReadLine(), out var n) && n >= 1 && n <= choices.Length) return choices[n - 1];
        Console.WriteLine($"Please type a number from 1 to {choices.Length}.");
    }
}

record Question(string Text, string Answer, string[] Wrong);
record Result(int Score, List<(Question Question, string Reply)> Mistakes);

class Game(IEnumerable<Question> questions, Random random)
{
    public Result Play(Func<Question, string[], string> ask)
    {
        var order = questions.ToArray();
        random.Shuffle(order);
        var mistakes = new List<(Question, string)>();
        foreach (var q in order)
        {
            string[] choices = [q.Answer, .. q.Wrong];
            random.Shuffle(choices);
            var reply = ask(q, choices);
            if (reply != q.Answer) mistakes.Add((q, reply));
        }
        return new Result(order.Length - mistakes.Count, mistakes);
    }
}
```
```text
Score: 2 of 3
  Where does counting start? You said at 1. It is at 0.
```

Play it yourself with `dotnet run play`. The game receives a function that answers, so it does not know whether a person or a test is playing.

</details>

**Step 4: make it yours.**

1. Beginner: write ten questions about something you like.
2. Confident: load the questions from a JSON file with `System.Text.Json`.
3. Advanced: add a time limit for each question, using `CancellationTokenSource`.
4. Master's: ask weak questions more often. Compare two rules for choosing the next question on simulated learners.

## Test yourself

```tutor
# Values and types -> values-and-names
? What is `7 / 2` in C#?
= 3
~ Both sides are `int`. What type is the answer?
! Whole number division drops the rest.
? Which type should hold money?
= decimal
~ One of the decimal types is exact for values like 0.1.
! `decimal` stores decimal digits exactly. `double` does not.
? What does this show?
| var n = 4;
| Console.WriteLine($"{n * 2}!");
= 8!
~ What happens to the part in curly brackets after a `$`?
! The expression is worked out and placed in the text.
# Collections and null -> lists-and-dictionaries
? `var f = new List<int> { 4, 5, 6 };` What is `f[^1]`?
= 6
~ The mark `^` counts from the other end.
! `^1` is the last item.
? `d` is a dictionary without the key "x". What does `d["x"]` do?
* It throws a `KeyNotFoundException`
- It gives `null`
- It adds "x"
~ Compare it with `TryGetValue`, which exists for a reason.
! Reading a missing key with `[]` is an error.
? What does `((string?)null)?.Length ?? -1` give?
= -1
~ What does `?.` give when the left side is null? What does `??` do then?
! `?.` gives null, and `??` replaces it.
# Classes and records -> classes-and-records
? `record P(int X);` What is `new P(1) == new P(1)`?
= True
~ Do records compare by place in memory or by content?
! Records compare by content. For a normal class it would be False.
? What does `{ get; private set; }` allow?
* Everyone reads, only the class changes
- Only the class reads
- Everyone changes
~ Which half carries the word `private`?
! Only setting is private.
? `S` is a struct. `var b = a; b.N = 5;` What happens to `a.N`?
* Nothing
- It becomes 5
- An error
~ Does the assignment copy the value or a reference?
! A struct is copied, so `b` is separate.
# LINQ -> ask-questions-with-linq
? Which method keeps only some of the items?
= Where || where()
~ SQL uses the same word.
! `Where` filters, `Select` changes each item.
? When does `list.Where(x => x > 1)` do its work?
* When you go through the result
- At once
- When the program ends
~ Is a query a result or a description?
! It waits until something asks for items. `ToList()` runs it at once.
? What makes it possible to turn a lambda into SQL?
* It is kept as an expression tree
- It is compiled to machine code
- It is a string
~ The library must be able to read the code. In which form?
! `Expression<...>` keeps the code as data.
# Waiting -> waiting-without-freezing
? What does `await` do to the thread while waiting?
* It gives it back for other work
- It blocks it
- It starts a second one
~ Think of the washing machine.
! The method pauses, not the thread.
? `var a = F(); var b = F(); await a; await b;` Each takes 1 second. How many seconds in total?
= 1 || about 1 || one
~ When did the second one start?
! Both were already running when the first `await` came.
? Why can `.Result` lock up an app with windows?
* It blocks the thread that is needed to finish the task
- It deletes the result
- It runs the task twice
~ Who has to run the rest of the async method?
! The rest wants the window's thread, and that thread is stuck waiting for it.
# Speed and threads -> spans
? What does `line[..4]` create when `line` is a `ReadOnlySpan<char>`?
* A window, with no copy
- A new string
- An array
~ What was the reason for having spans?
! A span only points at existing memory.
? Why may a span not be a field of a class?
* It could outlive the memory it points at
- It is too large
- Classes cannot have fields of that kind of number
~ How long can an object on the heap live, compared with something on the stack?
! The compiler keeps spans on the stack for safety.
? `count++` from many threads gives too small a number. What fixes it?
* `Interlocked.Increment(ref count)`
- Making `count` a `long`
- Adding `await`
~ What must happen to the three steps read, add and write?
! They become one step that cannot be interrupted.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [LINQ: reconciling object, relations and XML in the .NET framework](https://doi.org/10.1145/1142473.1142552) (Meijer and others, 2006). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/) (Microsoft). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
