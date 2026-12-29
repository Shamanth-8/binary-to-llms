# Code for Language 1: Java from scratch

You need a JDK, version 21 or newer (on Ubuntu: `sudo apt install openjdk-21-jdk`; on Windows or macOS, any OpenJDK build such as Eclipse Temurin). Check with `java -version` and `javac -version`. Everything here builds with plain `javac` and `java`: no Maven, Gradle or internet needed.

Tested here with OpenJDK 21.0.13 on Linux (December 2026).

## Run one example

Since Java 11 you can run a single file directly, and Java compiles it in memory:

```bash
java Basics.java
```

Or the classic two steps, which leave `.class` files in `out/`:

```bash
javac -d out Basics.java
java -cp out Basics
javap -c -cp out Hello      # look at the bytecode (section 2 of the lesson)
```

## The files

| File | Topic | What you should see |
|---|---|---|
| `Hello.java` | first program, `javap -c` demo | `Hello, Java!` and `7 squared is 49` |
| `Basics.java` | primitive types, overflow, `var`, loops, switch expression, overloading, arrays, Strings, `StringBuilder`, text block | `Integer.MAX_VALUE + 1 = -2147483648`, `Average: 78.75`, `a1 == a2 ? false   a1.equals(a2) ? true` |
| `Oop.java` | encapsulation, abstract class, inheritance, interface with default method, polymorphism, pattern matching `instanceof` | `Monthly payroll: 157000`, `Rejected: name required` |
| `Exceptions.java` | checked vs unchecked, multi-catch, `finally`, try-with-resources | `Caught checked exception: balance 300 < 1000` |
| `GenericsCollections.java` | generic class and method, `ArrayList`, `HashMap.merge`, `TreeMap`, `TreeSet`, `Comparator`, `ArrayDeque` | word counts, `by marks, high first: [(Meera, 95), (Asha, 88), (Ravi, 74)]` |
| `StreamsRecords.java` | lambdas, `Function`/`Predicate`, records, streams, `groupingBy`, `Optional` | `total deposits = 17700.0`, `net per account: {A1=3500.0, A2=9000.0, A3=700.0}` |
| `Threads.java` | race condition, `synchronized`, `AtomicLong`, thread pool, virtual threads (Java 21) | `unsafe` count below 4,000,000 (it changes every run), the other two exactly 4,000,000 |

## Build-along project: `bank/`

A console bank with accounts, transactions, transfers, file save and tests. It uses the standard Maven folder layout (`src/main/java`, `src/test/java`) so it can move to Maven later, but it builds with plain `javac`.

```bash
cd bank
javac -d out $(find src -name "*.java")
java -cp out bank.BankTest          # runs the 8 tests: "8 passed, 0 failed"
java -cp out bank.BankApp           # the interactive menu; data goes to bank.txt
```

On Windows PowerShell, replace the `$(find ...)` part with: `javac -d out (Get-ChildItem -Recurse src -Filter *.java).FullName`

A session to paste in:

```
open Asha 1000
open Ravi 250.50
dep AC1001 500
wd AC1002 1000
tx AC1001 AC1002 300
list
hist AC1001
quit
```

| File | What it holds |
|---|---|
| `src/main/java/bank/Account.java` | balance in paise (a `long`), deposit, withdraw, history |
| `src/main/java/bank/Transaction.java` | a `record` with an `enum` type |
| `src/main/java/bank/InsufficientFundsException.java` | a checked exception |
| `src/main/java/bank/Bank.java` | `LinkedHashMap` of accounts, transfer, streams for totals, save and load to a text file |
| `src/main/java/bank/BankApp.java` | the console menu with a switch on commands |
| `src/test/java/bank/BankTest.java` | 8 JUnit-style tests and a 20-line runner that finds `test...` methods by reflection |

## What was tested here

- Every example file compiled with `javac -Xlint:all` and ran; outputs match the table above.
- `javap -c` output in the lesson is copied from a real run on `Hello`.
- `bank/`: all 8 tests pass; an interactive session (the one above) was piped in and `bank.txt` was checked; a second run reloaded the file correctly and handled an unknown account and a missing argument.

## Not tested here

- `spring-untested/`: a Spring Boot app and REST controller. Spring Boot's libraries come from Maven Central, and this build environment was only allowed to install Python packages, so these files were never compiled. To try them, generate a project at start.spring.io with the "Spring Web" dependency, copy both files into `src/main/java/com/example/demo/`, and run `./mvnw spring-boot:run`.
- The `pom.xml` and JUnit 5 test shown in the lesson (sections 12 and 13) were not run, for the same reason.
