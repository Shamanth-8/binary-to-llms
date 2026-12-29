# Lesson M9: Personal computers and object-oriented programming

**Era:** 1970s to 2000s · **Time to read:** about 25 minutes

## What you'll learn

- How computers moved from labs to homes
- What object-oriented programming (OOP) is, with a simple example
- Why C++ and then Java took over big software
- Why Java is still the backbone of banks and large companies

---

## 1. Computers for everyone

| Year | Milestone |
|---|---|
| 1971 | Intel 4004 microprocessor makes small computers possible |
| 1975 | Altair 8800 kit; Bill Gates and Paul Allen write a BASIC for it and found Microsoft |
| 1977 | Apple II, Commodore PET, TRS-80: ready-made home computers |
| 1981 | **IBM PC**. Other companies copy its design, creating the "PC compatible" world running MS-DOS, later Windows |
| 1984 | Apple Macintosh brings the mouse and windows to the mass market |
| 1990s | PCs become normal in offices and homes; Windows 95 is a huge launch |

Software suddenly had millions of users and grew enormous: word processors, spreadsheets, games, databases. Programs went from thousands of lines to millions. A new problem appeared: **how do big teams keep huge programs organised?**

## 2. Object-oriented programming (OOP)

OOP's answer: organise code around **objects**, little bundles that hold **data** and the **functions (methods)** that work on that data.

The ideas came from **Simula** (Norway, 1960s) and were made famous by **Smalltalk** (Alan Kay's group at Xerox PARC, 1970s).

### A simple example

Think of a bank account. It has data (owner, balance) and actions (deposit, withdraw).

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance       # "_" means: don't touch directly

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self._balance += amount

    def withdraw(self, amount):
        if amount > self._balance:
            raise ValueError("Not enough money")
        self._balance -= amount

    def balance(self):
        return self._balance

acc = BankAccount("Sham", 1000)
acc.deposit(500)
print(acc.balance())   # 1500
```

- The **class** `BankAccount` is the blueprint.
- `acc` is an **object** (an **instance**) made from that blueprint.

### The four big OOP ideas

1. **Encapsulation**: keep the data inside the object and only change it through its methods. Nobody can set the balance to −1,000,000 by accident; they must go through `withdraw`, which checks.
2. **Abstraction**: users of the object only need to know *what* it does (`deposit`), not *how*.
3. **Inheritance**: build a new class from an existing one. A `SavingsAccount` can inherit everything from `BankAccount` and add interest.
4. **Polymorphism**: different objects can respond to the same method call in their own way. A `Circle` and a `Square` can both have `area()`, and code can call `shape.area()` without caring which shape it is.

OOP isn't the only good way to organise code (functional programming is popular again, and many teams prefer simpler "composition over inheritance"), but it shaped nearly every major language from the 1990s onward.

## 3. C++: C with objects

Bjarne Stroustrup started "C with Classes" at Bell Labs in 1979; it was renamed **C++** and released commercially in 1985.

- Keeps C's speed and low-level control.
- Adds classes, and later templates (generic code) and a large standard library.
- Used for: game engines (Unreal), browsers (Chrome, Firefox), databases, trading systems, embedded systems, and the cores of AI frameworks (PyTorch and TensorFlow are largely C++ under the hood).

The cost: C++ is big and complex, and you still manage memory yourself, so the old C memory bugs are still possible.

## 4. Java: "write once, run anywhere"

In the early 1990s James Gosling's team at Sun Microsystems wanted a language for devices with many different chips. Java was released in **1995** with these goals:

- **Portable**: compile to **bytecode** that runs on the **Java Virtual Machine (JVM)** on any OS (Lesson 7). Hence the slogan "write once, run anywhere".
- **Safer than C++**: no manual memory management (garbage collection), no direct pointer arithmetic, strong static typing.
- **Object-oriented** from the ground up, with a large standard library.
- Familiar C-like syntax so C/C++ programmers could switch easily.

### Why big companies chose Java and still use it

- **Stability**: code written decades ago still runs. Banks love that.
- **Static typing** catches errors early in codebases with millions of lines and hundreds of developers.
- **Performance**: the JVM's JIT compiler makes long-running server programs fast.
- **Huge ecosystem**: frameworks like **Spring** for enterprise backends, build tools (Maven, Gradle), and a large hiring pool.
- **Android**: Android apps were written mainly in Java for years (Google made **Kotlin**, another JVM language, the preferred choice in 2019).
- **Big data**: Hadoop, Kafka, Spark (Scala, a JVM language) and Elasticsearch run on the JVM.

The cost: Java is **verbose** (lots of code for simple things) and slower to experiment with than Python. That's the trade-off you'll see in Lesson 12.

Hello world in Java vs Python:

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

```python
print("Hello")
```

## 5. Microsoft's answer: C# and .NET

Microsoft released **C#** (with the **.NET** platform) in the early 2000s (announced 2000, version 1.0 in 2002). It's similar in spirit to Java: bytecode, garbage collection, static typing, OOP. It's strong in Windows business software, enterprise backends, and game development with the **Unity** engine. Since 2016, .NET also runs on Linux and Mac.

## 6. The bigger picture

By 2000, software had layers:

```
Your business app (Java / C#)
Frameworks (Spring, .NET)
Virtual machine (JVM / CLR)
Operating system (Windows / Linux)
Hardware
```

Each layer made programmers more productive at the cost of some speed. As hardware kept getting faster, that trade usually paid off. The next big change was connecting all these computers together.

---

## Key terms

- **Class / object**: blueprint / a thing built from it
- **Encapsulation, abstraction, inheritance, polymorphism**: the four OOP pillars
- **C++**: C plus objects, fast and complex
- **Java / JVM**: portable, safe, statically typed language on a virtual machine
- **C# / .NET**: Microsoft's Java-like platform

## Check yourself

1. In the bank account example, how does encapsulation stop mistakes?
2. What does "write once, run anywhere" mean, and what makes it true?
3. Give two reasons a bank might choose Java over Python for its core system.
4. Name one product built with C++.

**Previous:** [Lesson 8](08-operating-systems.md) · **Next:** [Lesson 10: The internet and the web](10-the-internet-and-the-web.md)
