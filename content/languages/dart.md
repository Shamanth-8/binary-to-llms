---
name: "Dart"
year: 2011
by: "Lars Bak and Kasper Lund at Google"
shelf: "Big general-purpose languages"
typing: "static, strong"
runs: "native code or JavaScript"
files: ".dart"
books: [T3]
order: 16
---

The language of Flutter, which makes one app for many kinds of screen.

## What it is

Dart had a quiet start until Flutter arrived. While you are building, changes show up in the running app almost at once; when you ship, it compiles to fast native code.

> **Real-life example:** With Flutter, one small team can ship the same shopping app to Android, iPhone and the web.

## A first taste

```dart
void main() {
  final books = ['Binary', 'Logic', 'Dart'];
  for (final title in books) {
    print('On the shelf: $title');
  }
}
```

To run it:

```bash
dart run hello.dart
```

## Good at

- One codebase for phones, web and desktop
- Instant reload while building
- Easy if you know Java or JavaScript

## Watch out for

- Rarely used without Flutter
- Smaller library collection than JavaScript

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A to-do list app in Flutter.

### Level 2: Confident

- Classes and null safety
- Futures and streams
- Test a package

### Level 3: Advanced

- Isolates
- Performance of Flutter screens
- Native code

### Level 4: Master's level

- Sound type systems
- Just-in-time and ahead-of-time compilers
- Interface rendering

**A master's-size project:** Measure one animation in debug and release builds and explain every difference.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Dart documentation](https://dart.dev/language) (Google). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Response time in man-computer conversational transactions](https://doi.org/10.1145/1476589.1476628) (Miller, 1968). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
