---
name: "Java"
year: 1995
by: "James Gosling at Sun Microsystems"
shelf: "Big general-purpose languages"
typing: "static, strong"
runs: "bytecode on the Java Virtual Machine"
files: ".java"
books: [G1, T2]
order: 11
---

Write it once and run it on any machine that has a Java Virtual Machine.

## What it is

Java compiles to bytecode, a language for an imaginary computer called the JVM. Any real computer with a JVM can run it. Memory is cleaned up automatically, and the language changes slowly and carefully, which big companies like.

> **Real-life example:** Many banks run their account systems on Java, and Android was built around it.

## A first taste

```java
import java.util.List;

public class Hello {
    public static void main(String[] args) {
        List<String> books = List.of("Binary", "Logic", "Java");
        for (String title : books) {
            System.out.println("On the shelf: " + title);
        }
    }
}
```

To run it:

```bash
java Hello.java
```

## Good at

- Large, long-lived business systems
- Excellent tools and libraries
- Easy to hire for

## Watch out for

- Wordy next to newer languages
- Slower to start than native programs

## Your path, from zero to master's level

This page is a complete course. You need no other page and no earlier knowledge. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Run your first program

1. Install a JDK (Java Development Kit), version 21 or newer, for example from adoptium.net.
2. Open a terminal and type `java --version`. You should see the number.
3. Save this as `Hello.java`. The file name matches the class name, capital letter included.

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```
```text
Hello
```

4. In the same folder, type `java Hello.java`.

That is a lot of words for one line of output. For now you need only this: Java code lives inside a `class`, and the program starts at the line with `main`. `System.out.println` shows a line of text. Each instruction ends with a semicolon. The other words are explained in level 2, where they start to matter.

In the lessons below, short pieces go inside the curly brackets of `main`. Those that use lists also need `import java.util.*;` as the first line of the file.

#### Values and names

A **variable** is a named box. In Java you say what kind of thing goes in, and that never changes.

> **Real-life example:** A form has a box marked "Age" and one marked "Name". Nobody lets you write your name in the age box. Java checks this before the program runs.

```java
int price = 40;
double rate = 0.18;
String name = "Asha";
boolean member = true;
int total = price * 3;
price = 99;
System.out.println(name + " pays " + total + ", member: " + member);
System.out.println(7 / 2 + " and " + 7 / 2.0 + ", rate " + rate);
```
```text
Asha pays 120, member: true
3 and 3.5, rate 0.18
```

`int` is a whole number, `double` a decimal, `String` text, `boolean` true or false. `total` keeps 120, because it was worked out before `price` changed. Two whole numbers divide to a whole number.

**Predict:** what does `"Sum: " + 2 + 3` give? *(Answer: `Sum: 23`. Java goes from left to right, and once text is involved, `+` joins. Write `"Sum: " + (2 + 3)`.)*

#### Choices and loops

```java
int[] marks = {35, 72, 95};
for (int m : marks) {
    if (m >= 90) {
        System.out.println(m + " excellent");
    } else if (m >= 50) {
        System.out.println(m + " pass");
    } else {
        System.out.println(m + " try again");
    }
}
int coins = 10;
while (coins >= 4) {
    coins -= 4;
}
System.out.println("Left: " + coins);
```
```text
35 try again
72 pass
95 excellent
Left: 2
```

The `for` line reads "for each `m` in `marks`". `while` repeats as long as its test is true. Compare numbers with `==`, `!=`, `<`, `>`, `<=`, `>=`. Join tests with `&&` (and), `||` (or), `!` (not).

**Predict:** `String a = new String("hi"), b = new String("hi");` What is `a == b`? *(Answer: false. For objects, `==` asks "is it the same object?". For "the same letters", write `a.equals(b)`. This is the most common mistake of Java beginners.)*

#### Methods

A **method** is a named piece of work. It says what goes in and what comes out.

```java
class Shop {
    static double withTax(double price) {
        return price * 1.18;
    }

    static void greet(String name) {
        System.out.println("Hi " + name);
    }

    public static void main(String[] args) {
        greet("Ravi");
        System.out.println(withTax(100));
    }
}
```
```text
Hi Ravi
118.0
```

The word before the name is the type of the answer. `void` means there is none. `static` means "belongs to the class itself, no object needed".

#### Lists and maps

An `ArrayList` is a row of values that can grow. A `HashMap` finds a value by its key, as a phone finds a number by a name.

```java
List<String> fruits = new ArrayList<>(List.of("mango", "apple"));
fruits.add("banana");
System.out.println(fruits.get(0) + " " + fruits.size());

Map<String, Integer> stock = new HashMap<>();
stock.put("mango", 12);
System.out.println(stock.get("mango") + " " + stock.get("grape") + " " + stock.getOrDefault("grape", 0));
```
```text
mango 3
12 null 0
```

`<String>` says what the list holds. Counting starts at 0. A missing key gives `null`, which means "nothing here".

**Predict:** `int n = stock.get("grape");` What happens? *(Answer: a `NullPointerException`. Java tries to turn "nothing" into a number. Use `getOrDefault`.)*

#### Reading an error message

Java has two kinds. **Compile errors** come before the program starts, with a file and a line. **Exceptions** come while it runs, with a list of calls called the stack trace. Read its first line, then find the first line below it that names one of **your** files.

| Message | What it means |
|---|---|
| `cannot find symbol` | misspelt, or an `import` is missing |
| `incompatible types` | the value does not fit in that box |
| `NullPointerException` | you used something that was `null`; the message says what |
| `ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3` | positions end at length minus one |

**You are ready for level 2 when** you can write, without looking, a method that takes a list of numbers and returns the largest.

### Level 2: Confident

#### Classes and objects

A **class** is a plan, and an **object** is a thing built from it. Fields hold the data, methods work on it. `private` keeps others from touching the data directly, so the rules live in one place.

```java
class Account {
    private final String owner;
    private long paise = 0;

    Account(String owner) {
        this.owner = owner;
    }

    void deposit(long amount) {
        if (amount <= 0) throw new IllegalArgumentException("amount must be positive");
        paise += amount;
    }

    long balance() {
        return paise;
    }

    public static void main(String[] args) {
        Account asha = new Account("Asha"), ravi = new Account("Ravi");
        asha.deposit(500);
        System.out.println(asha.owner + " " + asha.balance() + ", " + ravi.owner + " " + ravi.balance());
    }
}
```
```text
Asha 500, Ravi 0
```

The part with the class's own name is the **constructor**: it runs at `new`. `this.owner` is the field, `owner` the value passed in. `final` means it is set once.

For plain data, write a **record** and get the constructor, `equals` and `toString` for free: `record Point(int x, int y) {}`.

#### Interfaces

An **interface** is a promise: "I can do this". Code that relies only on the promise works with every class that keeps it, including ones written next year.

```java
interface Shape { double area(); }
record Circle(double r) implements Shape { public double area() { return Math.PI * r * r; } }
record Square(double side) implements Shape { public double area() { return side * side; } }

List<Shape> shapes = List.of(new Circle(1), new Square(2));
for (Shape s : shapes) System.out.printf("%.2f%n", s.area());
```
```text
3.14
4.00
```

> **Real-life example:** A wall socket is an interface. The lamp does not care which power station is behind it.

Java also has **inheritance** (`class Dog extends Animal`), which takes over code from a parent. Prefer interfaces plus fields: a deep family tree of classes is hard to change later.

#### Streams

A **stream** describes what you want from a collection, step by step.

```java
record Sale(String item, int qty, int price) {}
var sales = List.of(new Sale("pen", 3, 10), new Sale("book", 1, 250), new Sale("pen", 2, 10));

int total = sales.stream().mapToInt(s -> s.qty() * s.price()).sum();
Map<String, Integer> byItem = sales.stream()
    .collect(Collectors.groupingBy(Sale::item, TreeMap::new, Collectors.summingInt(Sale::qty)));
System.out.println(total + " " + byItem);
```
```text
300 {book=1, pen=5}
```

`s -> s.qty() * s.price()` is a **lambda**, a small function without a name. `Sale::item` is short for `s -> s.item()`. `TreeMap` keeps its keys sorted. This piece also needs `import java.util.stream.*;`.

**Predict:** you write `sales.stream().filter(s -> { System.out.println("x"); return true; });` and nothing else. How many times is x printed? *(Answer: never. A stream does nothing until a final step such as `toList()` or `sum()` asks for a result.)*

#### Errors, files and tests

Use `try` with the resource in brackets, and it is closed for you, even after an error:

```java
var path = java.nio.file.Files.createTempFile("marks", ".txt");
java.nio.file.Files.writeString(path, "72\nabsent\n95\n");
int sum = 0;
try (var lines = java.nio.file.Files.newBufferedReader(path)) {
    for (String line; (line = lines.readLine()) != null; ) {
        try {
            sum += Integer.parseInt(line);
        } catch (NumberFormatException e) {
            System.out.println("Skipped: " + line);
        }
    }
}
System.out.println(sum);
```
```text
Skipped: absent
167
```

Real projects use a build tool, Maven or Gradle, which fetches libraries and runs tests. A JUnit test is a method marked `@Test` with a line such as `assertEquals(3, average(List.of(2, 4)));`.

### Level 3: Advanced

#### Equality and hashing

`HashMap` finds a key in two steps: `hashCode` picks a bucket, then `equals` compares inside it. So two equal objects must have the same hash code. Break this rule, and your key vanishes inside the map. Records do it right by themselves. Never change a field that takes part in the hash while the object is a key.

```java
class Bad {
    final int id;
    Bad(int id) { this.id = id; }
    @Override public boolean equals(Object o) { return o instanceof Bad b && b.id == id; }
}
record Good(int id) {}
System.out.println(new Bad(1).equals(new Bad(1)) + " " + Set.of(new Good(1)).contains(new Good(1)));
```
```text
true true
```

`Set.of(new Bad(1)).contains(new Bad(1))` would almost always be false, although the two are equal: they land in different buckets.

#### Generics and wildcards

`List<Integer>` is **not** a `List<Number>`. If it were, someone could add a `Double` to your list of integers. When a method only reads, say so with a wildcard:

```java
import java.util.*;

class Wild {
    static double sum(List<? extends Number> xs) {
        double total = 0;
        for (Number x : xs) total += x.doubleValue();
        return total;
    }
    public static void main(String[] args) {
        System.out.println(sum(List.of(1, 2)) + sum(List.of(0.5)));
    }
}
```
```text
3.5
```

Remember it as PECS: producer `extends`, consumer `super`. A list that gives you values is a producer.

#### Threads

`count++` is three steps: read, add, write. Two threads can read the same old value, and one addition is lost. Use the tools in `java.util.concurrent` and build as little as possible yourself.

```java
var hits = new java.util.concurrent.atomic.AtomicInteger();
try (var pool = java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor()) {
    for (int i = 0; i < 10_000; i++) pool.submit(hits::incrementAndGet);
}
System.out.println(hits.get());
```
```text
10000
```

**Virtual threads** (Java 21) are so cheap that each request can have its own. While one waits for the network, its real thread serves another. They do not make calculations faster.

`volatile` guarantees that other threads see a write, but it does not make `count++` one step.

**Predict:** thread A holds lock 1 and wants lock 2. Thread B holds lock 2 and wants lock 1. What happens? *(Answer: both wait forever, a **deadlock**. Always take locks in the same order.)*

#### Memory and the collector

Objects live on the **heap**, and a **garbage collector** frees those that can no longer be reached. Most objects die young, so the heap is split: the young part is cleaned often and quickly. A leak in Java is an object that you no longer need but still reach, usually through a forgotten static map or a listener.

Look before you tune: `java -Xlog:gc App` prints the pauses, and Java Flight Recorder shows what allocates. Then choose: G1 is the balanced default, ZGC aims for pauses below a millisecond, and Parallel gives the most work per second.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### How the JVM makes it fast

`javac` does little: it writes bytecode. The JVM first interprets it and counts. Hot methods go to a quick compiler (C1), and the hottest to an optimising one (C2). C2 uses what it has **seen**. If a call `shape.area()` has only ever met `Circle`, it inlines that code behind a cheap check. Should a `Square` arrive, the machine code is thrown away and the method falls back to the interpreter: **deoptimisation**.

Two lessons follow. A naive benchmark measures the warm-up, or code the compiler has removed because nobody uses its result, so use JMH. And small, simple methods are fast, because inlining makes everything after it possible.

#### What the types promise

**Featherweight Java**, the first paper on the reading list, shrinks the language to classes, fields, methods and casts, small enough to prove on a few pages that a program which passes the type checker does not go wrong. Then it adds generics and proves it again. It also explains **erasure**: generics are removed when compiling, so `List<String>` and `List<Integer>` are the same class at run time. That kept old code working, and it is why you cannot write `new T[10]`.

Full Java is larger than the model, and there are holes. Arrays are covariant, so `Object[] a = new String[1]; a[0] = 1;` compiles and fails while running with an `ArrayStoreException`. In 2016 Amin and Tate showed that wildcards together with `null` make the generic type system itself unsound.

#### The memory model

What may one thread see of another's work? The Java Memory Model (2004) answers with a relation called **happens-before**. If an unlock happens before a later lock of the same object, all writes before the unlock are visible after the lock. The same holds for writing and reading a `volatile`. Without such an edge, a loop like `while (!done) {}` may run forever, because the compiler may read `done` once.

#### Collector research

Every collector gives up something: throughput, pause time or memory. ZGC and Shenandoah move objects **while the program runs**, and use a small check at each pointer load so that nobody sees the old copy. That check is the price. Comparisons are hard because the heap size changes everything, so good papers show whole curves instead of one number.

#### Open questions to work on

- Can we state fairly what a garbage collector costs, compared with a perfect one?
- How much of the warm-up can be saved from one run and reused in the next?
- Where does code written for ordinary threads break or slow down on virtual ones?

**A master's-size project:** Compare two garbage collectors on a realistic service and explain the pauses you see. Fix the request rate, vary the heap from tight to generous, and report the slowest 1 in 100 and 1 in 1000 requests, not the average.

## Project: a library desk, step by step

You will build the program behind a library's front desk: lend books, take them back and list what is late. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: what is a loan?** Write down the facts: which book, who has it, when it is due. The facts never change once written. Which kind of type fits?

<details><summary>Show step 1</summary>

```java
record Loan(String book, String member, java.time.LocalDate due) {
    boolean isLate(java.time.LocalDate today) { return today.isAfter(due); }
}
var loan = new Loan("Binary", "Asha", java.time.LocalDate.of(2026, 3, 15));
System.out.println(loan.isLate(java.time.LocalDate.of(2026, 3, 15)) + " " + loan.isLate(java.time.LocalDate.of(2026, 3, 16)));
```
```text
false true
```

`today` is passed in. If the method asked the clock itself, you could not test it.

</details>

**Step 2: which collection?** The desk's most common question is "who has this book?". Which collection answers that without searching through everything?

<details><summary>Show step 2</summary>

```java
Map<String, String> holder = new HashMap<>();
holder.put("Binary", "Asha");
System.out.println(holder.containsKey("Binary") + " " + holder.containsKey("Logic"));
```
```text
true false
```

A map from the title to the loan. Finding a title takes about the same time with ten books or ten million.

</details>

**Step 3: the desk.** Write `lend`, `giveBack` and `late`. List what can go wrong before you start: an unknown book, a book that is already out, a member with too many books.

<details><summary>Show the whole program</summary>

```java
import java.time.LocalDate;
import java.util.*;

public class LibraryDesk {
    record Loan(String book, String member, LocalDate due) {
        boolean isLate(LocalDate today) { return today.isAfter(due); }
    }

    static class DeskException extends RuntimeException {
        DeskException(String message) { super(message); }
    }

    static class Desk {
        private static final int MAX_LOANS = 2;
        private static final int DAYS = 14;
        private final Set<String> books;
        private final Map<String, Loan> loans = new HashMap<>();

        Desk(Collection<String> books) { this.books = Set.copyOf(books); }

        Loan lend(String book, String member, LocalDate today) {
            if (!books.contains(book)) throw new DeskException("we do not own " + book);
            Loan old = loans.get(book);
            if (old != null) throw new DeskException(book + " is out until " + old.due());
            long has = loans.values().stream().filter(l -> l.member().equals(member)).count();
            if (has >= MAX_LOANS) throw new DeskException(member + " already has " + has + " books");
            Loan loan = new Loan(book, member, today.plusDays(DAYS));
            loans.put(book, loan);
            return loan;
        }

        void giveBack(String book) {
            if (loans.remove(book) == null) throw new DeskException(book + " was not lent");
        }

        List<Loan> late(LocalDate today) {
            return loans.values().stream()
                .filter(l -> l.isLate(today))
                .sorted(Comparator.comparing(Loan::due).thenComparing(Loan::book))
                .toList();
        }
    }

    static void attempt(Runnable action) {
        try {
            action.run();
        } catch (DeskException e) {
            System.out.println("Sorry: " + e.getMessage());
        }
    }

    public static void main(String[] args) {
        Desk desk = new Desk(List.of("Binary", "Logic", "Java", "Networks"));
        LocalDate day = LocalDate.of(2026, 3, 1);
        System.out.println(desk.lend("Binary", "Asha", day));
        desk.lend("Logic", "Asha", day.plusDays(3));
        attempt(() -> desk.lend("Java", "Asha", day.plusDays(3)));
        attempt(() -> desk.lend("Binary", "Ravi", day.plusDays(4)));
        attempt(() -> desk.lend("Magic", "Ravi", day.plusDays(4)));
        desk.giveBack("Logic");
        attempt(() -> desk.giveBack("Logic"));
        for (Loan l : desk.late(day.plusDays(20))) System.out.println("Late: " + l.book() + ", " + l.member());
    }
}
```
```text
Loan[book=Binary, member=Asha, due=2026-03-15]
Sorry: Asha already has 2 books
Sorry: Binary is out until 2026-03-15
Sorry: we do not own Magic
Sorry: Logic was not lent
Late: Binary, Asha
```

All checks come before the first change, so a refused request leaves nothing half done.

</details>

**Step 4: make it yours.**

1. Beginner: add a fine of 2 rupees for each late day.
2. Confident: move the classes to their own files, and write five JUnit tests, one for each way to fail.
3. Advanced: let two desks work at once. First write a test that lends one book twice, then fix it.
4. Master's: keep every event ("lent", "returned") and work out the state from them. Compare memory and start-up time with the simple version.

## Test yourself

```tutor
# Values and types -> values-and-names
? What does `System.out.println("1" + 2 + 3);` show?
= 123
~ Go from left to right. What is the type after the first `+`?
! Text plus anything is text, so everything is joined.
? What is `9 / 2`?
= 4
~ Both are `int`. What type is the answer?
! Whole number division drops the rest.
? Which type holds yes or no?
= boolean
~ It is named after the mathematician George Boole.
! `boolean` has two values, `true` and `false`.
# Comparing and loops -> choices-and-loops
? How do you test whether two Strings have the same letters?
* `a.equals(b)`
- `a == b`
- `a = b`
~ One of these asks whether it is the same object. Which asks about the content?
! `==` compares objects, `equals` compares content.
? What does this print?
| int n = 20;
| while (n > 5) n = n / 2;
| System.out.println(n);
= 5
~ Follow `n`: 20, then what? When does the test fail?
! 20, 10, 5. Then `5 > 5` is false.
? An array has length 3. What does position 3 give?
* An `ArrayIndexOutOfBoundsException`
- `null`
- 0
~ Which positions exist?
! Positions are 0, 1 and 2, and Java checks every use.
# Lists and maps -> lists-and-maps
? What does `map.get("x")` give if "x" is not there?
= null
~ It is Java's word for "nothing here".
! A missing key gives `null`. `getOrDefault` lets you choose.
? Why does `int n = map.get("x");` crash if "x" is missing?
* `null` cannot become an `int`
- The map is empty
- `get` needs two arguments
~ What must Java do to put an `Integer` object into an `int`?
! It calls a method on `null`: `NullPointerException`.
? You change a field of a key that is already in a `HashMap`. What can happen?
* The map no longer finds it
- The map moves it to the right place
- A compile error
~ When is the bucket chosen?
! The bucket was chosen from the old hash code.
# Classes and interfaces -> classes-and-objects
? What runs when you write `new Account("Asha")`?
* The constructor
- `main`
- `toString`
~ Which part has the same name as the class?
! The constructor sets up the new object.
? Why make fields `private`?
* So that the rules about the data live in one place
- To make the program faster
- So that nobody can read the source
~ If any code could change the balance, where would you put the check?
! Others must go through your methods, and the methods check.
? What does an interface contain?
* What a class promises to be able to do
- The private data of a class
- A finished object
~ Think of the wall socket.
! It lists methods. Classes that implement it supply them.
# Streams and generics -> streams
? `list.stream().map(x -> x + 1);` with nothing after it. What happens?
* Nothing is calculated
- The list is changed
- A new list is printed
~ What starts a stream?
! Without a final step such as `toList()`, no item is touched.
? Is a `List<Integer>` a `List<Number>`?
* No
- Yes
- Only if it is empty
~ What could you add through the second type?
! You could then add a `Double` to a list of integers.
? A method only reads numbers from a list. Which parameter fits best?
* `List<? extends Number>`
- `List<Number>`
- `List<? super Number>`
~ PECS: is this list a producer or a consumer?
! It produces values, so `extends`. Lists of `Integer` and `Double` both fit.
# Threads and the JVM -> threads
? Is `volatile int c; c++;` safe with two threads?
* No, an update can be lost
- Yes, `volatile` makes it one step
- It does not compile
~ How many steps is `c++`? Does being visible join them together?
! `volatile` makes writes visible. Use `AtomicInteger` for one step.
? What do virtual threads improve?
* Handling many tasks that mostly wait
- Speed of heavy calculation
- Garbage collection
~ What happens to the real thread while a virtual one waits?
! The real thread is free to serve another task. Cores do not become faster.
? Why does a method get faster after running thousands of times?
* The JVM compiles hot methods to machine code
- The file is cached on disk
- `javac` compiles it again
~ Who counts how often a method runs?
! The JVM counts calls and sends hot methods to its compilers.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Featherweight Java: a minimal core calculus for Java and GJ](https://doi.org/10.1145/503502.503505) (Igarashi and others, 2001). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Effective Java* (Bloch, first published 2001). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [Java language specification](https://docs.oracle.com/javase/specs/) (Oracle). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
