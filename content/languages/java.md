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

### Level 2: Confident

- Classes, interfaces and collections
- Streams and lambdas
- Write unit tests

### Level 3: Advanced

- Threads and the memory model
- Tune the garbage collector
- Design large programs

### Level 4: Master's level

- Type system theory
- How the virtual machine compiles code
- Collector research

**A master's-size project:** Compare two garbage collectors on a realistic service and explain the pauses you see.

## Learn it, level by level

**1. Beginner.** Java is a typed, object-oriented language that runs on the Java Virtual Machine (JVM), so the same program works on any computer. It powers Android, banks and huge business systems.

**2. Confident.** Learn classes and objects, methods, `if` and loops, arrays and the collections (`List`, `Map`), exceptions, and how to build with Maven or Gradle. Interfaces describe what an object can do.

**3. Advanced.** Advanced Java: generics, streams and lambdas, records, concurrency (threads, executors, virtual threads), testing with JUnit, and frameworks such as Spring Boot.

**4. Master's level.** Master's level: the JVM's garbage collectors and JIT compiler, memory models for concurrency, performance tuning and language design (see G1).

## See it in code

```java
import java.util.*;
import java.util.stream.*;

public class Main {
    record Student(String name, String city, int marks) {}

    public static void main(String[] args) {
        List<Student> students = List.of(
            new Student("Asha", "Mysuru", 88), new Student("Ravi", "Bengaluru", 72),
            new Student("Meera", "Bengaluru", 95), new Student("Kiran", "Mysuru", 64));

        Map<String, Double> avgByCity = students.stream()
            .collect(Collectors.groupingBy(Student::city, TreeMap::new, Collectors.averagingInt(Student::marks)));
        System.out.println("average by city: " + avgByCity);

        String toppers = students.stream()
            .filter(s -> s.marks() >= 85)
            .map(Student::name)
            .sorted()
            .collect(Collectors.joining(", "));
        System.out.println("85 and above: " + toppers);
    }
}
```

**What you should see:** Averages grouped by city and a sorted list of toppers, written as a stream pipeline over records. Run it directly with `java Main.java`.

```text
average by city: {Bengaluru=83.5, Mysuru=76.0}
85 and above: Asha, Meera
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Featherweight Java: a minimal core calculus for Java and GJ](https://doi.org/10.1145/503502.503505) (Igarashi and others, 2001). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *Effective Java* (Bloch, first published 2001). Book. Take one chapter a week, do its exercises and use the newest edition you can find.
3. [Java language specification](https://docs.oracle.com/javase/specs/) (Oracle). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
