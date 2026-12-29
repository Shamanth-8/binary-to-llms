# Guide G1: Java from scratch, and where it's used

**For:** anyone who knows a little Python and wants the language that runs most bank, enterprise and Android backends · **Before this:** [Lesson 6: C++ from scratch](../main-path/06-cpp-from-scratch.md), [Lesson 9: Personal computers and OOP](../main-path/09-personal-computers-and-oop.md), [Lesson 12: Choosing a language](../main-path/12-choosing-a-language.md) · **Time to read:** about 70 minutes, plus an evening of building

## What you'll learn

- Where Java came from, and why "write once, run anywhere" mattered in 1995
- The **JVM**, **bytecode** (a real `javap -c` dump), the **JIT** and **garbage collection**
- Syntax from zero: classes, `main`, types, control flow, methods, arrays, Strings
- OOP, exceptions, generics, collections, lambdas, streams, records and threads
- Maven and Gradle project layout, JUnit tests, and a minimal Spring Boot REST controller
- Where Java is used today, from Indian banking backends to Minecraft
- Build along: a console bank with transfers, file save and tests

All code is in [code/languages/G01-java/](../../../code/languages/G01-java/README.md).

---

## 1. How Java got here

In **1991** a small team at **Sun Microsystems** led by **James Gosling** started the **Green project**. The goal was software for consumer devices like TV set-top boxes. Those devices used many different chips, and C++ (Lesson 6) had to be recompiled, and often rewritten, for each one. Gosling designed a new language, first called **Oak**, that compiled to an imaginary machine's instructions instead of a real chip's. Any device with a small program that understood those instructions could run the same code.

The set-top box market did not take off, but the **web** did (Lesson 10). Sun renamed the language **Java**, announced it in **1995**, and shipped **JDK 1.0** in January 1996. Browsers could download small Java programs called **applets** and run them safely on any computer. The slogan was **"write once, run anywhere"**.

Applets faded, but Java found its real home on **servers**: one program ran on Windows, Linux and big Unix machines, memory was managed for you (no `malloc` and `free` bugs from Lesson 5), and the strict language suited large teams.

| Year | Milestone |
|---|---|
| 1991 | Green project at Sun; the language is called Oak |
| 1995 | Renamed Java and announced; JDK 1.0 ships in January 1996 |
| 1998 to 1999 | "Java 2"; **J2EE** (Java 2 Enterprise Edition) brings standard APIs for web apps, databases and messaging on servers |
| 2004 | Java 5: generics, enums, annotations, the for-each loop |
| 2006 to 2007 | Sun releases Java as open source (**OpenJDK**) |
| 2008 | First Android phone; Android apps are written in the Java language |
| 2010 | **Oracle buys Sun** and takes over Java |
| 2014 | Java 8 (LTS): lambdas and streams, the biggest change in a decade. Spring Boot 1.0 also arrives |
| 2017 to 2018 | Java 9 adds modules; from Java 10 a new version ships **every six months**. J2EE (later called Java EE) moves to the Eclipse Foundation as **Jakarta EE** |
| 2018, 2021 | Java 11 and Java 17 (both LTS) |
| 2023 | Java 21 (LTS): **virtual threads**, pattern matching for `switch`, record patterns |
| 2025 | Java 25 (LTS) |

**LTS** means **long-term support**: a version that vendors patch for many years. Most companies jump from one LTS to the next (8, 11, 17, 21, 25) and skip the versions in between. In 2026 you will still meet plenty of Java 8 and 11 code in older banking systems, while new projects start on 21 or 25.

## 2. The JVM: bytecode, JIT and garbage collection

C compiles straight to machine code for one chip (Lesson 5). Python is compiled to bytecode and interpreted (Lesson 7). Java sits in between:

```
Hello.java  --javac-->  Hello.class  --java (the JVM)-->  runs on any OS and CPU
 source                  bytecode         interprets, then JIT-compiles hot code to machine code
```

The **Java Virtual Machine (JVM)** is a program (written mostly in C++) that runs `.class` files. Each OS and chip has its own JVM, but the `.class` files are the same everywhere: that is the whole trick behind "write once, run anywhere".

### Seeing the bytecode

```java
// Hello.java
public class Hello {
    static int square(int x) {
        return x * x;
    }

    public static void main(String[] args) {
        System.out.println("Hello, Java!");
        System.out.println("7 squared is " + square(7));
    }
}
```

```bash
javac -d out Hello.java      # compile: makes out/Hello.class
java -cp out Hello           # run it
javap -c -cp out Hello       # disassemble the bytecode
```

Real output for `square`:

```
  static int square(int);
    Code:
       0: iload_0      // push local variable 0 (x) onto the stack
       1: iload_0      // push x again
       2: imul         // pop two ints, multiply, push the result
       3: ireturn      // return the int on top of the stack
```

This is a **stack machine**, like the push and pop in assembly (Lesson 4), but for an imaginary CPU. The `i` means "int": bytecode is typed, so the JVM can verify a class file before running it and refuse code that treats an int as a memory address. In `main` you'll also see `getstatic`, `ldc`, `invokevirtual` (call `println`) and `invokestatic` (call `square`).

### The JIT: why Java is fast

A plain interpreter is slow. The HotSpot JVM starts by interpreting, but **counts** how often each method runs. When a method gets "hot", the **just-in-time (JIT) compiler** turns its bytecode into real machine code while the program runs. Modern JVMs use **tiered compilation**: a quick compiler (C1) first, then an optimising compiler (C2) for the hottest code. Because it watches the real program, the JIT can make bets a C compiler cannot. That is why long-running Java servers get close to C++ speed, while a tiny Java program feels slow to start.

### Garbage collection: no `free()`

In C you call `malloc` and must remember `free` (Lesson 5). In Java you write `new Account(...)` and never free it. The **garbage collector (GC)** finds objects that nothing points to any more and reclaims their memory. Most objects die young (a temporary string, a loop variable), so JVMs split the heap into a **young generation**, collected often and cheaply, and an **old generation** for long-lived objects. **G1** has been the default collector since Java 9 and aims for short, predictable pauses; **ZGC** and **Shenandoah** do most of their work alongside your program, keeping pauses around a millisecond even on huge heaps.

The trade-off: GC uses some extra memory and CPU, and a pause at the wrong moment can hurt a trading system. In return a whole class of bugs (use-after-free, double free, most leaks) disappears.

## 3. Your first program, line by line

Every Java program lives inside a **class**, and the file name must match the public class name (`Hello.java` holds `public class Hello`).

`public static void main(String[] args)` is the entry point: `static` means it belongs to the class so no object is needed, `void` means it returns nothing, and `args` holds command-line arguments. In `System.out.println`, `System` is a class, `out` is a static field holding a print stream, and `println` prints a line. Semicolons and braces work like C.

Since Java 11 you can skip `javac` for a single file: `java Hello.java` compiles in memory and runs. Java 21 previewed, and Java 25 finalised, an even shorter form for beginners where a file can be just a `void main()` method with no class around it. You will still see the full form in every real codebase, so learn that one.

## 4. Types, variables and operators

Java is **statically typed** like C: every variable has a type fixed at compile time. There are eight **primitive** types, and everything else is an **object**.

| Type | Bytes | Example | Notes |
|---|---|---|---|
| `byte` | 1 | `byte b = 100;` | -128 to 127 |
| `short` | 2 | `short s = 30_000;` | underscores make big numbers readable |
| `int` | 4 | `int i = 2_000_000_000;` | the everyday whole number |
| `long` | 8 | `long l = 8_000_000_000L;` | note the `L` |
| `float` | 4 | `float f = 7.6f;` | note the `f` |
| `double` | 8 | `double d = 3.14159;` | the everyday decimal |
| `char` | 2 | `char c = 'A';` | a UTF-16 unit, so `(int) 'A'` is 65 |
| `boolean` | 1 (in practice) | `boolean ok = true;` | only `true` or `false`, never 0 or 1 |

Unlike C, these sizes are the **same on every machine**, which is part of "run anywhere". Integer overflow wraps around and is defined behaviour, not a mystery:

```java
int max = Integer.MAX_VALUE;
System.out.println(max + 1);          // -2147483648
var city = "Bangalore";               // var: the compiler infers String (still static typing)
```

Operators are the same as C (`+ - * / % == != < > && || ! ++ +=`). Integer division truncates: `7 / 2` is `3`; write `(double) 7 / 2` for `3.5`. **Never use `double` for money**: `0.1 + 0.2` is not exactly `0.3`. Our bank stores paise in a `long`; real banks also use the `BigDecimal` class.

## 5. Control flow and methods

```java
static String grade(int marks) {
    if (marks >= 90) return "O";
    else if (marks >= 80) return "A";
    else if (marks >= 70) return "B";
    else return "C";
}

int[] marks = {88, 74, 95, 58};
for (int k = 0; k < marks.length; k++) { ... }   // classic C-style loop
for (int m : marks) { ... }                       // for-each loop
while (n < 100) n *= 2;

String name = switch (day) {                      // switch expression (Java 14+)
    case 1 -> "Monday";
    case 2 -> "Tuesday";
    default -> "Some other day";
};
```

A **method** declares its return type and the type of every parameter. Methods with the same name but different parameter types are **overloaded**, and the compiler picks the right one:

```java
static int add(int a, int b) { return a + b; }
static double add(double a, double b) { return a + b; }
```

Java always **passes by value**, like C. For objects, the value passed is a **reference** (a safe, managed pointer), so a method can change the object's contents but cannot make the caller's variable point somewhere else. This is exactly how Python behaves too.

## 6. Arrays and Strings

Arrays have a fixed size, know their own `length`, and are **bounds-checked**. Reading `squares[5]` on a 5-element array throws `ArrayIndexOutOfBoundsException` instead of silently reading other memory like C (Lesson 5's buffer overflow).

```java
int[] squares = new int[5];                 // all zeros to start
Arrays.sort(marks);                         // java.util.Arrays has sort, fill, toString
System.out.println(Arrays.toString(marks)); // [58, 74, 88, 95]
```

A `String` is an **immutable object**: every "change" makes a new String. Two rules catch every beginner:

```java
String a1 = new String("hi"), a2 = new String("hi");
a1 == a2         // false: == compares references (are they the same object?)
a1.equals(a2)    // true:  equals compares contents. Always use equals for Strings
```

Building a string in a loop with `+=` creates many throwaway objects, so use `StringBuilder`. Useful methods: `length()`, `charAt(i)`, `substring(a, b)`, `indexOf("x")`, `split(" ")`, `trim()`, `toUpperCase()`, `String.format("%.2f", x)`. Java 15 added **text blocks** with triple quotes for multi-line text such as JSON or SQL.

## 7. Object-oriented Java

Lesson 9 explained the ideas of OOP. Java was designed around them: there are no free functions, only methods inside classes.

```java
interface Payable {                         // a contract: "anything Payable has monthlyPay()"
    double monthlyPay();
    default String describePay() {          // interfaces may carry default code
        return String.format("pays %.0f a month", monthlyPay());
    }
}

abstract class Employee implements Payable {
    private final String name;              // encapsulation: hidden inside
    protected final int id;                 // visible to subclasses
    Employee(String name, int id) {         // constructor
        if (name == null || name.isBlank()) throw new IllegalArgumentException("name required");
        this.name = name;
        this.id = id;
    }
    public String getName() { return name; }        // controlled, read-only access
    public abstract String role();                   // subclasses must fill this in
    @Override public String toString() { return role() + " #" + id + " " + name + " " + describePay(); }
}

class Engineer extends Employee {           // inheritance: an Engineer IS an Employee
    private final double salary;
    Engineer(String name, int id, double salary) { super(name, id); this.salary = salary; }
    @Override public String role() { return "Engineer"; }
    @Override public double monthlyPay() { return salary / 12; }
}
```

| Idea | Java keyword | What it buys you |
|---|---|---|
| **Encapsulation** | `private` fields, public methods | Nobody can set a negative balance from outside; the class guards its own rules |
| **Inheritance** | `extends`, `super(...)` | Share code between related classes. A class extends only **one** class |
| **Interfaces** | `interface`, `implements` | A class can implement **many** interfaces. Unrelated classes (an `Engineer` and a `Contractor`) can both be `Payable` |
| **Polymorphism** | `@Override` | A `List<Payable>` can hold engineers, interns and contractors, and `p.monthlyPay()` runs each one's own version |

Access levels: `private` (this class only), no keyword (same package), `protected` (package plus subclasses), `public` (everyone). `final` on a field means it can be set once; on a class, it cannot be extended. Every class secretly extends `Object`, which supplies `toString()`, `equals()` and `hashCode()`. If you override `equals`, override `hashCode` too, or `HashMap` will lose your objects.

An `abstract` class is a half-finished parent that cannot be created directly. See `Oop.java` for the full payroll example.

## 8. Exceptions

Java signals errors with **exceptions**, like Python, but with a twist: **checked** exceptions.

| Kind | Extends | Must you handle it? | Examples |
|---|---|---|---|
| **Checked** | `Exception` | Yes: catch it, or declare `throws` on your method, or it will not compile | `IOException`, our `InsufficientFundsException` |
| **Unchecked** | `RuntimeException` | No | `NullPointerException`, `IllegalArgumentException`, `ArrayIndexOutOfBoundsException` |
| **Error** | `Error` | No, and you usually can't recover | `OutOfMemoryError`, `StackOverflowError` |

```java
static void withdraw(int amount) throws InsufficientFundsException {
    if (amount <= 0) throw new IllegalArgumentException("amount must be positive");
    if (amount > balance) throw new InsufficientFundsException("balance " + balance + " < " + amount);
    balance -= amount;
}

try {
    withdraw(1000);
} catch (InsufficientFundsException e) {
    System.out.println("Caught: " + e.getMessage());
} finally {
    // always runs, error or not
}

try (BufferedReader r = new BufferedReader(new FileReader("data.txt"))) {   // try-with-resources
    ...                                                                       // r.close() is automatic
}
```

The idea behind checked exceptions: an expected failure (a missing file, a short balance) is part of the method's contract, and the compiler makes sure callers think about it. Many developers find them noisy, and newer JVM languages such as Kotlin dropped them, but you will see them everywhere in Java code.

## 9. Generics and collections

**Generics** let one class work with many types while keeping type safety. `List<String>` is a list that only accepts Strings; `cities.add(42)` will not even compile. You can write your own, such as `class Pair<A, B>` or a method `static <T extends Comparable<T>> T largest(List<T> items)` (both in `GenericsCollections.java`).

Collections hold objects, not primitives, so `int` is automatically **boxed** into `Integer` (and unboxed back). The **Collections Framework** is Java's version of Python's built-in list, dict and set:

| Interface | Common class | Python cousin | Key operations |
|---|---|---|---|
| `List` | `ArrayList` | `list` | `add`, `get(i)`, `set`, `remove`, `size`, `contains` |
| `Map` | `HashMap` (`TreeMap` sorted, `LinkedHashMap` keeps insertion order) | `dict` | `put`, `get`, `getOrDefault`, `merge`, `containsKey`, `entrySet` |
| `Set` | `HashSet` (`TreeSet` sorted) | `set` | `add`, `contains`, `remove` |
| `Deque` | `ArrayDeque` | `collections.deque` | `push`, `pop`, `offer`, `poll` |

```java
Map<String, Integer> wordCount = new HashMap<>();
for (String w : text.split(" ")) {
    wordCount.merge(w, 1, Integer::sum);       // add 1, or start at 1
}
```

Program to the interface (`List<String> x = new ArrayList<>()`) so you can swap the class later. `List.of(...)` makes an **immutable** list; adding to it throws an exception.

## 10. Lambdas, streams and records

Java 8 brought **lambdas**, short functions you can pass around, like Python's `lambda` but able to hold many lines:

```java
Function<Integer, Integer> square = x -> x * x;
Predicate<String> isLong = s -> s.length() > 5;
BiFunction<Integer, Integer, Integer> add = (a, b) -> a + b;
```

**Streams** process a collection as a pipeline: a source, then steps like `filter` and `map`, then a terminal step like `sum` or `collect`. Nothing runs until the terminal step.

```java
record Txn(String account, String type, double amount) {}   // a record: one line, immutable

double totalDeposits = txns.stream()
    .filter(t -> t.type().equals("DEPOSIT"))
    .mapToDouble(Txn::amount)          // method reference, same as t -> t.amount()
    .sum();

Map<String, Double> net = txns.stream().collect(Collectors.groupingBy(
    Txn::account, TreeMap::new,
    Collectors.summingDouble(t -> t.type().equals("DEPOSIT") ? t.amount() : -t.amount())));
// {A1=3500.0, A2=9000.0, A3=700.0}
```

If you know SQL (Lesson 11), `filter` is `WHERE`, `map` is the `SELECT` list, and `groupingBy` is `GROUP BY`. A **record** (Java 16) writes the constructor, getters, `equals`, `hashCode` and `toString` for you, like a Python dataclass with `frozen=True`. `Optional<T>` holds a value that might be missing, a safer alternative to returning `null`.

## 11. Threads basics

Java has had threads since version 1.0. A **thread** is a separate path of execution inside your program, and on a multi-core CPU (Lesson 8) threads really do run at the same time. That brings the most famous concurrency bug, the **race condition**:

```java
unsafeCounter++;   // really three steps: read, add 1, write back
```

When four threads do this a million times each, two threads often read the same old value and one update is lost. Real output from `Threads.java`:

```
expected      4000000
unsafe        3922094   <- lost updates (race condition)
synchronized  4000000
atomic        4000000
```

The fixes: mark a method `synchronized` so only one thread runs it at a time (a lock), or use `AtomicLong`, which uses a single atomic CPU instruction. In real code, don't create threads by hand; give tasks to a **thread pool** (`ExecutorService`) and collect results through `Future`s.

Java 21's **virtual threads** are a big deal for servers. A normal thread maps to an OS thread and costs real memory, so a server might manage a few thousand. Virtual threads are managed by the JVM and are cheap enough to start one per request: `Threads.java` starts 10,000 that each sleep 10 ms and finishes almost instantly. Unlike Python (Guide G2), Java has no global lock, so threads give real parallel speed-ups for CPU work too.

## 12. Packages, Maven and Gradle

Real projects group classes into **packages** (`package bank;` at the top of a file) that match folders, and use a **build tool** to compile, download libraries, run tests and package a `.jar` (a zip of `.class` files). The two big ones are **Maven** (XML config, very common in enterprise and banking) and **Gradle** (a Groovy or Kotlin script, standard for Android). Both use the same folder layout, which our bank project copies:

```
bank/
├── pom.xml                       (Maven) or build.gradle (Gradle)
└── src/
    ├── main/java/bank/           your code: Account.java, Bank.java ...
    └── test/java/bank/           your tests: BankTest.java
```

In `pom.xml` you list libraries. Adding JUnit 5 looks like this (not run here, because this build environment could not download from Maven Central):

```xml
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <version>5.11.0</version>
  <scope>test</scope>
</dependency>
```

Then `mvn test` compiles and runs every test, and `mvn package` builds `target/bank-1.0.jar`. The Gradle versions are `gradle test` and `gradle build`. Libraries are named by `groupId:artifactId:version` and come from **Maven Central**, Java's equivalent of PyPI.

## 13. Testing with JUnit

**JUnit** (created by Kent Beck and Erich Gamma) is the standard Java test library. With JUnit 5 a test looks like this (not run here, for the same reason as above):

```java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class BankTest {
    @Test
    void overdraftIsRefused() {
        Bank b = new Bank();
        Account a = b.open("Ravi", 10_000);
        assertThrows(InsufficientFundsException.class, () -> b.withdraw(a.getNumber(), 10_001));
        assertEquals(10_000L, a.getBalancePaise());
    }
}
```

JUnit finds methods marked `@Test` using **reflection** (code that inspects classes at run time), creates a fresh object for each, and reports which ones threw. Our build-along uses the same idea in 20 lines of plain Java, with helpers named `assertEquals`, `assertTrue` and `assertThrows`, so it runs with nothing but `javac` and `java`. Moving it to real JUnit later means adding `@Test` and changing one import.

## 14. Where Java is used today

| Area | How Java shows up |
|---|---|
| **Banking and fintech backends, including in India** | Core banking, payments, loan and card systems at banks and insurers run on large Java codebases, on **Spring Boot** today and Java EE in older systems. Java with Spring Boot is one of the most requested skills in Bangalore backend and fintech job posts |
| **Indian IT services** | TCS, Infosys, Wipro, HCLTech, Tech Mahindra and others run huge numbers of Java projects for clients worldwide, from maintaining Java 8 systems to moving them to Spring Boot microservices on the cloud |
| **E-commerce and big web companies** | Flipkart, Amazon, Netflix and LinkedIn are well known for large Java (and JVM) backends: order, catalogue, payment and recommendation services |
| **Android** | Apps were written in Java from the first phone in 2008. Since 2019 Google prefers **Kotlin**, which compiles to the same bytecode and mixes freely with Java; huge amounts of Android code are still Java |
| **Big data** | Hadoop is written in Java; **Kafka** (born at LinkedIn) in Java and Scala; **Spark** in Scala on the JVM; **Elasticsearch**, Cassandra and Flink in Java. If you do data engineering (Track 5), you will run JVM software daily |
| **Games** | **Minecraft: Java Edition** is the best-known Java game, and its huge modding scene is Java (the separate Bedrock edition is C++) |
| **Trading systems** | Many banks and exchanges write low-latency trading systems in Java, tuning the GC and reusing objects to avoid pauses (the famous LMAX Disruptor queue came from a Java exchange) |
| **Developer and security tools** | IntelliJ IDEA and Android Studio, Jenkins, and in security **Burp Suite** and the NSA's **Ghidra** reverse-engineering tool (Track 8) |

### Spring Boot: a minimal REST controller

Most new Java backends use **Spring Boot**. Spring (2002 onward) is a framework that creates your objects and wires them together (**dependency injection**); Spring Boot (2014) adds sensible defaults and an embedded web server, so one `main` method starts a whole web service. These files are in `spring-untested/` and were **not compiled here**, because Spring's libraries must be downloaded from Maven Central:

```java
@SpringBootApplication                       // switch on auto-configuration and scan for components
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);   // starts Tomcat on port 8080
    }
}

@RestController                              // methods return data, turned into JSON
@RequestMapping("/api/accounts")
public class AccountController {
    record Account(long id, String owner, long balance) {}
    record NewAccount(String owner, long balance) {}
    private final Map<Long, Account> store = new ConcurrentHashMap<>();
    private final AtomicLong ids = new AtomicLong(1);

    @GetMapping                              // GET /api/accounts
    public List<Account> all() { return List.copyOf(store.values()); }

    @PostMapping                             // POST /api/accounts with a JSON body
    @ResponseStatus(HttpStatus.CREATED)
    public Account create(@RequestBody NewAccount req) {
        long id = ids.getAndIncrement();
        Account a = new Account(id, req.owner(), req.balance());
        store.put(id, a);
        return a;
    }
}
```

The words starting with `@` are **annotations**: labels that Spring reads at start-up. `@GetMapping` says "call this method for HTTP GET on this path" (Lesson 10 explains HTTP). `@RequestBody` says "turn the JSON body into a `NewAccount`". A `ConcurrentHashMap` is used because a web server handles many requests on many threads at once (section 11). In a real app the map would be a database table through Spring Data JPA, and Track 2 covers APIs in depth.

## 15. How AI is changing Java work

Java's verbosity used to be its biggest complaint: getters, constructors, boilerplate tests. AI assistants now write that boilerplate in seconds, which removes much of the pain. Big practical wins in 2026:

- **Upgrading old code.** Many companies have millions of lines on Java 8. Coding agents (Lesson 22) are used to move code to 17 or 21, replace old APIs and fix the compile errors, with humans reviewing.
- **Explaining legacy systems.** Asking an assistant "what does this 3,000-line service do?" is now a normal first step in Indian IT services projects.
- **Tests.** Generating JUnit tests for untested classes is one of the most reliable uses.
- **AI inside Java apps.** Libraries such as Spring AI and LangChain4j let Java backends call LLMs, use embeddings and build RAG features (Lesson 19) without switching to Python.

What still needs you: understanding the JVM when production slows down (GC pauses, thread dumps, memory leaks through forgotten references), designing transactions so money never goes missing, and reviewing generated code for security holes. Java's strict types also help AI tools: the compiler catches many of their mistakes instantly.

---

## Build along

All code is in [code/languages/G01-java/](../../../code/languages/G01-java/README.md). Run each example with `java File.java` in this order: `Hello`, `Basics`, `Oop`, `Exceptions`, `GenericsCollections`, `StreamsRecords`, `Threads`. Then run `javap -c` on `Hello` and match each instruction to section 2.

Then build the project in `bank/`, which uses almost everything above: `private` fields guarding a balance kept in **paise** as a `long` (so money never rounds), a `Transaction` **record** with an **enum**, a **checked** `InsufficientFundsException`, a `LinkedHashMap` of accounts, **streams** for totals, an all-or-nothing `transfer`, a **file save** that writes a temp file and then swaps it in (so a crash mid-save can't destroy data), and 8 JUnit-style tests.

```bash
cd code/languages/G01-java/bank
javac -d out $(find src -name "*.java")
java -cp out bank.BankTest
java -cp out bank.BankApp
```

```
PASS testOpenGivesSequentialNumbers
...
8 passed, 0 failed

> open Asha 1000
Opened AC1001 for Asha
> open Ravi 250.50
Opened AC1002 for Ravi
> wd AC1002 1000
Refused: account AC1002 has Rs 250.50, cannot take Rs 1000.00
> tx AC1001 AC1002 300
OK
> list
AC1001 Asha               Rs 700.00
AC1002 Ravi               Rs 550.50
Total held: Rs 1250.50
```

Quit, start it again, type `list`, and your accounts are still there, loaded from `bank.txt`.

## Key terms

- **JVM**, **bytecode**, **JIT compiler**, **garbage collector**, **LTS release**, **OpenJDK**
- **Primitive type**, **reference**, **boxing**, **pass by value**
- **Encapsulation**, **inheritance**, **interface**, **polymorphism**, **abstract class**
- **Checked vs unchecked exception**, **try-with-resources**
- **Generics**, **`ArrayList`**, **`HashMap`**, **lambda**, **stream**, **record**, **`Optional`**
- **Race condition**, **`synchronized`**, **thread pool**, **virtual thread**
- **Maven**, **Gradle**, **JUnit**, **annotation**, **Spring Boot**, **dependency injection**

## Check yourself

1. What does `javac` produce, what does `java` do with it, and why does that make "write once, run anywhere" possible?
2. Why does `a1 == a2` print `false` for two Strings with the same text, and what should you use instead?
3. What is the difference between a checked and an unchecked exception? Give one example of each from this lesson.
4. Four threads each run `counter++` a million times and the total comes out below 4,000,000. Explain why, and give two fixes.

## Try this next

1. **Add interest.** Give `Bank` a method `applyInterest(double annualRate)` that adds one month's interest to every account as a new transaction type `INTEREST`. Store the result in paise and round with `Math.round`. Write a test for it in `BankTest`.
2. **Use streams for a statement.** Add a `statement AC` command that prints the total deposited, total withdrawn and the largest transaction, using `stream().filter(...).mapToLong(...).sum()` and `max(...)`.
3. **Make it thread-safe.** Start 8 threads that each transfer Rs 1 back and forth between two accounts 10,000 times, and check whether the total is still correct. Then fix `Bank` with `synchronized` and run it again.

## Go deeper (MTech / PhD level)

- **The Java Language Specification and The Java Virtual Machine Specification** (Oracle, free online): the exact rules of the language and every bytecode instruction; the reference behind `javap` output.
- **Effective Java, 3rd edition** by Joshua Bloch: 90 items of expert advice on API design, generics, exceptions and concurrency from one of the authors of the Collections Framework.
- **Java Concurrency in Practice** by Brian Goetz and others: the classic text on the Java memory model, locks, atomics and thread-safe design.
- **The Garbage Collection Handbook** by Richard Jones, Antony Hosking and Eliot Moss: the theory behind generational, concurrent and region-based collectors like G1 and ZGC.
- **"A Brief History of Just-In-Time"** by John Aycock (ACM Computing Surveys, 2003): a survey of JIT compilation from Lisp to Java.

**Back to:** [README](../../reference/contents.md)
