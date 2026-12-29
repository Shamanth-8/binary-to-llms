---
name: "Kotlin"
year: 2011
by: "JetBrains"
shelf: "Big general-purpose languages"
typing: "static, strong"
runs: "bytecode on the JVM, JavaScript or native"
files: ".kt"
books: [T3]
order: 14
---

A shorter, safer Java, and Google's preferred language for Android.

## What it is

JetBrains makes programming tools in Java and wanted something less wordy that still worked with all its old code. Kotlin's compiler makes you deal with missing values (null) before they can crash the app.

> **Real-life example:** Many of the apps on an Android phone are written in Kotlin.

## A first taste

```kotlin
fun main() {
    val books = listOf("Binary", "Logic", "Kotlin")
    val borrowed: String? = null
    books.forEach { println("On the shelf: $it") }
    println("Borrowed: ${borrowed ?: "nothing yet"}")
}
```

To run it:

```bash
kotlinc hello.kt -include-runtime -d hello.jar && java -jar hello.jar
```

## Good at

- Android apps
- Works side by side with Java
- Protection from null mistakes

## Watch out for

- Slower to compile than Java
- Mostly used in the Java and Android world

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A tip calculator app for Android.

### Level 2: Confident

- Null safety and data classes
- Extension functions
- Coroutines

### Level 3: Advanced

- Flows and structured concurrency
- Build a small domain language
- Share code across platforms

### Level 4: Master's level

- Theory of coroutines
- Compiler plug-ins
- Study of null safety in practice

**A master's-size project:** Measure how null safety changes the crash reports of open-source apps that moved from Java.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Kotlin documentation](https://kotlinlang.org/docs/home.html) (JetBrains). Official or free guide. Read its contents page first, then keep it open while you work.
2. *Kotlin in Action* (Jemerov and Isakova, first published 2017). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
