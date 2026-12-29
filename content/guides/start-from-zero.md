---
title: "Start from zero"
order: 1
minutes: 10
---

For anyone who has never studied computers. No maths, no code and nothing to install.

## What is a computer?

A computer is a machine that follows instructions, one after another, very quickly. That is all it does. It does not understand what it is doing.

> **Real-life example:** Think of a cook who follows a recipe exactly. If the recipe says "add salt" twice, the cook adds salt twice. A computer is that cook: fast, tireless and unable to guess what you meant.

Inside, a computer is made of billions of tiny switches. Each switch is either off or on. We write off as **0** and on as **1**. One such 0 or 1 is called a **bit**, and writing things with only these two signs is called **binary**. That is where the name of this library begins.

## How can switches hold a photo or a song?

By agreeing on a code. If everybody agrees that `01000001` means the letter A, then eight switches can hold a letter. A photo is a long list of numbers, each saying how bright one dot is. A song is a list of numbers that says how a loudspeaker should move. Once something is a list of numbers, a computer can store it, copy it and change it.

## What is a program?

A **program** is the recipe: a list of instructions somebody wrote. The app you use to send messages is a program. So is the thing that shows this page. All programs together are called **software**. The parts you can touch, such as the screen and the chips, are **hardware**.

## What is a programming language?

Writing instructions as 0s and 1s is slow and painful. So people invented languages that are easier to write, and programs that turn them into 0s and 1s. Python, C and JavaScript are three of them.

Here is a complete program in Python. It says: remember the number 3, then print that many stars.

```python
stars = 3
print("*" * stars)
```

Running it shows `***`. Change the 3 to a 10 and you get ten stars. You have just read, understood and changed a program.

Why are there so many languages? For the same reason there are many kinds of vehicle. A bicycle, a bus and a crane all move things, but you would not swap them.

## What is a software field?

A **field** is a kind of work people do with computers. One person makes games, another protects banks from thieves, another teaches computers to read X-ray pictures. They all write programs, but they need different knowledge. This library has a short book for each field.

## From binary to LLMs, in eight steps

This is the whole story the library tells.

1. Switches that are off or on can stand for numbers.
2. A few switches wired together can add numbers.
3. Many such circuits make a **processor**, which follows instructions.
4. An **operating system** lets many programs share one machine.
5. **Programming languages** let people write those programs in words.
6. **Networks** join machines together. The biggest one is the internet.
7. With enough examples, a program can **learn** a pattern instead of being told every rule. This is **machine learning**.
8. A program that has learned from huge amounts of text, and predicts the next piece of text, is a **large language model**, or **LLM**. The AI assistants people chat with are built on these.

## How to use this library

- **Topic floors.** Eleven floors, each about one part of computing. Take the lift and pull a book off a shelf.
- **Short books.** One for every language and every field. Each starts from zero and climbs through four levels: beginner, confident, advanced and master's.
- **Full books.** Longer courses that teach one subject step by step, with code to run.
- **History tower.** One floor for every year, if you like stories.
- **Glossary.** Every special word, explained. If a word stops you, look there: [glossary](../reference/glossary.md).

You do not need to read everything. Nobody does. Pick one path and follow it.

## Try it now, without installing anything

On a computer, open any web page in Chrome, Edge or Firefox and press **F12**. A panel opens. Choose **Console**, click next to the small arrow, type this and press Enter:

```javascript
"ha".repeat(5)
```

You should see `"hahahahaha"`. You gave a computer an instruction and it obeyed. Try another word or another number. You cannot break anything: closing the panel puts everything back.

## Check yourself

1. What is a bit? *(Answer: one switch that is off or on, written as 0 or 1.)*
2. What is the difference between hardware and software? *(Answer: hardware is the parts you can touch, software is the instructions they follow.)*
3. Does a computer understand your program? *(Answer: no. It follows the instructions exactly, even when they are wrong.)*

## Where to go next

- To write real programs, set up your computer with [Lesson M0](../books/main-path/00-setting-up-your-computer.md). It explains every step.
- To choose a first language, most beginners are happy with [Python](../languages/python.md). Children often start with [Scratch](../languages/scratch.md).
- To see how far you can go, read [From zero to master's level](from-zero-to-masters.md).
