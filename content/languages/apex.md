---
name: "Apex"
year: 2007
by: "Salesforce"
shelf: "Chips, graphics and special jobs"
typing: "static, strong"
runs: "runs on Salesforce servers"
files: ".cls"
books: [T2]
order: 69
---

Java-like code that runs inside Salesforce.

## What it is

Salesforce keeps track of customers for many businesses. When its built-in settings are not enough, developers add rules in Apex. The platform limits how much each piece of code may do so that customers share servers fairly.

> **Real-life example:** A sales team's record may email the right manager automatically because of a few lines of Apex.

## A first taste

```java
public class Greeter {
    public static void run() {
        List<String> books = new List<String>{ 'Binary', 'Logic', 'Apex' };
        for (String title : books) {
            System.debug('On the shelf: ' + title);
        }
    }
}
```

To try it: run it in the Salesforce Developer Console.

## Good at

- Demand among Salesforce customers
- No servers to look after
- Easy if you know Java

## Watch out for

- Works only on Salesforce
- Strict limits to plan around

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** Copy a customer's city onto each new order.

### Level 2: Confident

- Queries and changes to records
- Triggers
- Tests

### Level 3: Advanced

- Work within platform limits
- Background jobs
- Connect to other systems

### Level 4: Master's level

- Multi-tenant platform design
- Low-code research
- Security of shared systems

**A master's-size project:** Compare a code solution with a low-code one for the same process: time, faults and upkeep.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Apex developer guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm) (Salesforce). Official or free guide. Read its contents page first, then keep it open while you work.
2. *Designing Data-Intensive Applications* (Kleppmann, first published 2017). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
