---
name: "Desktop applications"
floor: web-and-apps
languages: [csharp, cpp, visual-basic, pascal, python]
books: [M9]
order: 10
---

Programs installed on a computer, with windows and menus.

## What it is

Editors, music players and design tools often run as desktop programs because they need speed, files and big screens. You can build for one system with its own tools, or for all of them at once with a cross-platform toolkit.

> **Real-life example:** A video editor lives on the desktop because the files are far too large to keep sending over the internet.

## The main ideas

- **Event loop:** wait for a click, then react
- **Widget:** a button, list or text box
- **Installer:** how it reaches the user
- **Background thread:** keeps the window from freezing

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Open a window with a button
2. Read and save a file
3. Do slow work in the background
4. Package an installer

**Build this first:** A plain text editor with open, save and find.

### Level 2: Confident

- Build a window with menus and shortcuts
- Keep the window responsive during slow work
- Package an installer

### Level 3: Advanced

- Undo and redo, plug-ins and document formats
- Accessibility on each system
- Automatic updates that are signed

### Level 4: Master's level

- How window systems and toolkits work inside
- Text layout for many scripts
- Interaction research

**A master's-size project:** Write a text buffer that stays fast on a file of one gigabyte and compare two data structures for it.

## Tools you will meet

- Qt
- WPF
- Electron or Tauri
- GTK

## Where it can lead

- Desktop developer
- Tools programmer
- Windows developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Direct Manipulation: A Step Beyond Programming Languages](https://doi.org/10.1109/mc.1983.1654471) (Shneiderman, 1983). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Ropes: An alternative to strings](https://doi.org/10.1002/spe.4380251203) (Boehm and others, 1995). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
