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

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A small library system: add a book, lend it, return it.

#### Theory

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

- Classes, interfaces and collections
- Streams and lambdas
- Write unit tests

#### Theory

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

- Threads and the memory model
- Tune the garbage collector
- Design large programs

#### Theory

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

### Level 4: Master's and PhD level

- Type system theory
- How the virtual machine compiles code
- Collector research

**A master's-size project:** Compare two garbage collectors on a realistic service and explain the pauses you see.

#### Theory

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

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Featherweight Java: a minimal core calculus for Java and GJ](https://doi.org/10.1145/503502.503505) (Igarashi and others, 2001). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Effective Java* (Bloch, first published 2001). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [Java language specification](https://docs.oracle.com/javase/specs/) (Oracle). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
