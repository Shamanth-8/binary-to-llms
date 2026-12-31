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

#### Theory recap

Java is a language for large, long-lived programs: banking systems, Android apps, big-data tools and much enterprise software. You write `.java` files, the compiler turns them into **bytecode**, and the Java Virtual Machine (JVM) runs that bytecode on any operating system. Since Java 11 you can run a single file directly with `java Main.java`.

Every piece of code lives in a **class**. A program starts in `public static void main(String[] args)`. Java is **statically typed**: you declare types (`int count = 3;`, `String name = "Asha";`, `double price = 9.5;`), or let the compiler infer with `var`. The compiler catches type mistakes before the program runs.

Choices use `if` and `switch`; loops use `for`, the enhanced `for (String b : books)` and `while`. Methods are functions inside classes. Statements end with semicolons and blocks use curly braces.

A **class** describes a kind of object: its fields (data) and methods (behaviour). `new Book("Wings of Fire")` creates an object. A **record** (Java 16 and later) is a short way to write a class that just holds data.

#### Worked example

> **Real-life example:** A college library wants a tiny system to add books, lend them to students and take them back.

1. Write a `Book` class with a title and who has borrowed it.
2. Keep books in an `ArrayList`.
3. Write `lend` and `giveBack` methods that refuse impossible actions.
4. Print the shelf after each step.

#### Code

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    static class Book {
        final String title;
        String borrower = null;
        Book(String title) { this.title = title; }
        public String toString() { return title + (borrower == null ? " [on shelf]" : " [with " + borrower + "]"); }
    }

    static List<Book> shelf = new ArrayList<>();

    static String lend(String title, String student) {
        for (Book b : shelf) {
            if (b.title.equals(title)) {
                if (b.borrower != null) return title + " is already with " + b.borrower;
                b.borrower = student;
                return student + " borrowed " + title;
            }
        }
        return "No book called " + title;
    }

    static String giveBack(String title) {
        for (Book b : shelf) {
            if (b.title.equals(title) && b.borrower != null) {
                String who = b.borrower;
                b.borrower = null;
                return who + " returned " + title;
            }
        }
        return title + " was not lent out";
    }

    public static void main(String[] args) {
        shelf.add(new Book("Wings of Fire"));
        shelf.add(new Book("The Guide"));
        System.out.println(lend("Wings of Fire", "Asha"));
        System.out.println(lend("Wings of Fire", "Ravi"));
        System.out.println(giveBack("Wings of Fire"));
        System.out.println(lend("Clean Code", "Ravi"));
        System.out.println(shelf);
    }
}
```

**What you should see:** Asha borrows a book, Ravi is refused because Asha has it, Asha returns it, a missing title is reported, and the shelf shows both books back on it.

```text
Asha borrowed Wings of Fire
Wings of Fire is already with Asha
Asha returned Wings of Fire
No book called Clean Code
[Wings of Fire [on shelf], The Guide [on shelf]]
```

#### Try it yourself

1. Why does the code compare titles with `.equals` and not `==`? *(Answer: `==` checks whether two references point to the same object; `.equals` compares the text)*
2. Add a method that counts how many books are lent out. *(Answer: loop over `shelf` and count books whose `borrower != null`, or use `shelf.stream().filter(b -> b.borrower != null).count()`)*

#### Common mistakes

- Comparing strings with `==` instead of `.equals`.
- Forgetting that the file name must match the public class name when compiling with `javac`.
- Calling a method on a variable that is `null`, which throws a NullPointerException.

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

#### Theory recap

An **interface** lists methods a class promises to provide, without saying how. Code written against an interface (`List<Book>`) works with any class that implements it (`ArrayList`, `LinkedList`). This is how large Java programs stay flexible.

The **collections framework** gives ready-made structures: `List` (ordered), `Set` (no duplicates), `Map` (key to value), with implementations such as `ArrayList`, `HashSet` and `HashMap`. **Generics** (`Map<String, Integer>`) let the compiler check what goes inside.

**Lambdas** are short anonymous functions (`b -> b.pages() > 300`), and **streams** process collections in a pipeline: `filter`, `map`, `sorted`, `collect`. `Collectors.groupingBy` groups items by a key in one line.

Professional Java is tested with **JUnit**: small test methods that call your code and assert results. Build tools such as Maven and Gradle download libraries and run the tests.

#### Worked example

> **Real-life example:** An online bookshop wants a report: books grouped by genre, the average price per genre, and the three longest books.

1. Define a `Book` record with title, genre, pages and price.
2. Use a stream with `groupingBy` to group titles by genre.
3. Use `averagingDouble` for the average price per genre.
4. Sort by pages, longest first, and take three.

#### Code

```java
import java.util.*;
import java.util.stream.*;

public class Main {
    record Book(String title, String genre, int pages, double price) {}

    interface Discount { double apply(double price); }

    public static void main(String[] args) {
        List<Book> books = List.of(
            new Book("Wings of Fire", "Biography", 180, 299),
            new Book("The Guide", "Fiction", 220, 199),
            new Book("Train to Pakistan", "Fiction", 190, 250),
            new Book("Sapiens", "History", 443, 499),
            new Book("India After Gandhi", "History", 900, 799));

        Map<String, List<String>> byGenre = books.stream()
            .collect(Collectors.groupingBy(Book::genre, TreeMap::new,
                     Collectors.mapping(Book::title, Collectors.toList())));
        System.out.println(byGenre);

        Map<String, Double> avg = books.stream()
            .collect(Collectors.groupingBy(Book::genre, TreeMap::new, Collectors.averagingDouble(Book::price)));
        System.out.println(avg);

        List<String> longest = books.stream()
            .sorted(Comparator.comparingInt(Book::pages).reversed())
            .limit(3).map(Book::title).toList();
        System.out.println("longest: " + longest);

        Discount festival = p -> p * 0.8;        // a lambda implementing the interface
        System.out.printf("Sapiens in the festival sale: Rs %.2f%n", festival.apply(499));
    }
}
```

**What you should see:** Titles grouped by genre in alphabetical order, the average price per genre, the three longest books, and a festival price worked out by a lambda.

```text
{Biography=[Wings of Fire], Fiction=[The Guide, Train to Pakistan], History=[Sapiens, India After Gandhi]}
{Biography=299.0, Fiction=224.5, History=649.0}
longest: [India After Gandhi, Sapiens, The Guide]
Sapiens in the festival sale: Rs 399.20
```

#### Try it yourself

1. Change the stream to list only books under Rs 300. *(Answer: `books.stream().filter(b -> b.price() < 300).map(Book::title).toList()`)*
2. Why pass `TreeMap::new` to `groupingBy`? *(Answer: a TreeMap keeps keys sorted, so the output order is predictable; the default HashMap has no fixed order)*

#### Common mistakes

- Modifying a list while looping over it with for-each, which throws ConcurrentModificationException.
- Writing long stream chains with side effects inside; keep lambdas pure.
- Using a `HashMap` and expecting its printed order to stay the same.

#### Diagram

How the interface and records fit together:

```mermaid
classDiagram
    class Discount {
        <<interface>>
        apply(price) double
    }
    class Book {
        <<record>>
        title
        genre
        pages
        price
    }
    Discount <|.. FestivalLambda
    Main --> Book : streams over
    Main --> Discount : uses
```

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

#### Theory recap

Java has had **threads** since 1996. Several threads can run at once on different cores, sharing objects in memory. Without care, two threads updating the same variable lose updates, because `count++` is really read, add and write. This is a **race condition**.

The **Java Memory Model** defines when one thread is guaranteed to see another's writes. `synchronized` blocks, `volatile` fields, locks and the classes in `java.util.concurrent` (such as `AtomicInteger`, `ConcurrentHashMap` and `ExecutorService`) give those guarantees. Since Java 21, **virtual threads** let programs run millions of lightweight threads for I/O-heavy work.

The JVM frees memory with a **garbage collector**. Modern collectors (G1 by default, plus ZGC and Shenandoah for very short pauses) are generational or region-based and can be tuned with flags such as heap size. You measure pauses with GC logs before changing anything.

Large programs are designed in layers with clear interfaces, **dependency injection** (passing a class what it needs instead of letting it create it), and immutability where possible, because immutable objects are automatically safe to share between threads.

#### Worked example

> **Real-life example:** A ticketing site counts seats sold as thousands of buyers click at once. A plain counter loses sales under load; a thread-safe counter does not.

1. Start 8 threads that each add 100,000 to a plain `int` counter.
2. Do the same with an `AtomicInteger`.
3. Compare both totals with the expected 800,000.

#### Code

```java
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    static int plain = 0;
    static AtomicInteger atomic = new AtomicInteger();

    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(8);
        for (int t = 0; t < 8; t++) {
            pool.submit(() -> {
                for (int i = 0; i < 100_000; i++) {
                    plain++;                    // read, add, write: not atomic
                    atomic.incrementAndGet();   // one indivisible step
                }
            });
        }
        pool.shutdown();
        pool.awaitTermination(1, TimeUnit.MINUTES);
        System.out.println("expected: 800000");
        System.out.println("atomic:   " + atomic.get());
        System.out.println("plain lost updates: " + (plain < 800_000 ? "yes" : "not this time"));
        System.out.println("cores available: " + (Runtime.getRuntime().availableProcessors() > 1 ? "more than one" : "one"));
    }
}
```

**What you should see:** The atomic counter always reaches 800000. The plain counter usually loses updates when the machine has several cores, though on a single core or a lucky run it may not.

```text
expected: 800000
atomic:   800000
plain lost updates: yes
cores available: more than one
```

#### Try it yourself

1. Why does `plain++` lose updates? *(Answer: two threads can both read the same value, both add one and both write it back, so one increment disappears)*
2. Would making `plain` `volatile` fix the race? *(Answer: no: volatile makes writes visible, but read, add and write are still three separate steps)*

#### Common mistakes

- Assuming code that works in a single-threaded test is thread-safe.
- Tuning garbage collector flags without measuring pauses first.
- Holding a lock while doing slow I/O, which blocks every other thread waiting for it.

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

#### Theory recap

At master's and PhD level, Java is a lens on type systems and virtual machines. Java's **generics** use type erasure: type arguments are checked at compile time and removed from the bytecode, which keeps old code compatible but limits what is known at run time. Wildcards (`? extends T`, `? super T`) express **variance**, and research has shown corner cases where Java's type system is unsound.

The **HotSpot JVM** starts by interpreting bytecode, profiles which methods are hot, and compiles them with the C1 and then the optimising C2 just-in-time compilers, using techniques such as inlining, escape analysis and speculative optimisation with deoptimisation. GraalVM offers a JIT written in Java and ahead-of-time native images.

**Garbage collection research** trades throughput, pause time and memory. ZGC and Shenandoah collect concurrently with coloured pointers or forwarding, keeping pauses to milliseconds on very large heaps; generational ZGC added young-generation collection. Benchmark suites such as DaCapo and Renaissance are used to compare collectors fairly.

Open questions include safe and fast interoperability with native code (the Foreign Function and Memory API), value types without object identity (Project Valhalla), and making start-up and warm-up fast for cloud services.

#### Worked example

> **Real-life example:** A payments service is slow for its first few thousand requests after each deploy. Engineers measure JIT warm-up before deciding whether to warm the service up or compile it ahead of time.

1. Time the same calculation in rounds: the first rounds run in the interpreter, later ones in compiled code.
2. Print which garbage collectors this JVM is using.
3. Compare early and late timings (exact numbers vary by machine).

#### Code

```java
import java.lang.management.ManagementFactory;

public class Main {
    static long work(int n) {
        long s = 0;
        for (int i = 0; i < n; i++) s += (i % 7) * (i % 11);
        return s;
    }

    public static void main(String[] args) {
        long[] times = new long[10];
        long check = 0;
        for (int round = 0; round < 10; round++) {
            long t0 = System.nanoTime();
            check += work(2_000_000);
            times[round] = System.nanoTime() - t0;
        }
        System.out.println("first round slower than last: " + (times[0] > times[9]));
        System.out.println("check value " + check);
        ManagementFactory.getGarbageCollectorMXBeans()
            .forEach(gc -> System.out.println("collector: " + gc.getName()));
        System.out.println("Java version: " + Runtime.version().feature());
    }
}
```

**What you should see:** Whether the first round was slower than the last (it usually is, because the JIT compiles the hot loop), a check value that keeps the work from being optimised away, the names of this JVM's garbage collectors, and the Java version.

```text
first round slower than last: true
check value 299999710
collector: G1 Young Generation
collector: G1 Concurrent GC
collector: G1 Old Generation
Java version: 21
```

#### Try it yourself

1. Why print `check` at all? *(Answer: without using the result, the JIT may remove the loop entirely as dead code, and you would time nothing)*
2. What does type erasure stop you doing? *(Answer: you cannot write `new T()` or check `x instanceof List<String>`, because the type argument is gone at run time)*

#### Common mistakes

- Benchmarking Java without warm-up, or without a harness such as JMH.
- Assuming generic type arguments exist at run time.
- Comparing garbage collectors on a toy program instead of a realistic workload and heap size.

#### Diagram

How HotSpot moves a method from interpreter to optimised code:

```mermaid
flowchart LR
    B[bytecode] --> I[interpreter + profiling]
    I -- warm --> C1[C1: quick compile]
    C1 -- hot --> C2[C2: optimising compile]
    C2 -- speculation fails --> D[deoptimise]
    D --> I
```

#### Research questions

- How can value types be added to Java without breaking the meaning of existing code that relies on object identity?
- What garbage collection design gives the best balance of pause time and throughput for latency-critical cloud services?
- Can JIT warm-up be predicted or shared between instances so that newly deployed services start fast?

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
