---
name: "UI and UX design"
floor: web-and-apps
languages: [css, html]
books: [T1]
order: 11
---

Making software easy and pleasant to use.

## What it is

UX is how the whole thing feels to use; UI is what the screens look like. Designers watch real people, sketch ideas, test them early and fix what confuses. A beautiful screen that nobody understands has failed.

> **Real-life example:** A door with a handle that says pull, when you must push, is bad UX. Apps make the same mistake.

## The main ideas

- **User research:** watch before you design
- **Wireframe:** a rough sketch of a screen
- **Hierarchy:** the important thing stands out
- **Consistency:** the same action looks the same
- **Usability test:** see where people get stuck

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Study apps you like
2. Sketch on paper
3. Learn spacing, type and colour
4. Test with five people
5. Improve and repeat

**Build this first:** Redesign one confusing screen from an app you use, then test it on a friend.

### Level 2: Confident

- Run a small usability test
- Use spacing, type and colour with a reason
- Build a clickable prototype

### Level 3: Advanced

- Design systems for large teams
- Plan interviews without leading questions
- Check a design with numbers and with people

### Level 4: Master's level

- Experiment design and statistics
- Models of human movement and attention
- Ethics of persuasive design

**A master's-size project:** Run a controlled comparison of two menu designs with at least twelve people and report the uncertainty honestly.

## Learn it, level by level

**1. Beginner.** UI (user interface) is how a product looks; UX (user experience) is how it feels to use. Good design makes the right action obvious and mistakes hard, for everyone including first-time users.

**2. Confident.** Learn the basics: visual hierarchy, spacing, contrast, consistent patterns, clear labels and feedback after every action. Sketch, then make clickable prototypes (Figma), then **test with real users**, which beats arguing about opinions.

**3. Advanced.** Advanced work: user research, information architecture, design systems, accessibility, measuring with analytics and A/B tests, and writing the words in the interface (UX writing).

**4. Master's level.** Master's level: human-computer interaction research, cognitive psychology and design for new interfaces such as voice and AR.

## See it in code

```python
# Fitts's law: how long it takes to hit a button depends on its distance and size.
from math import log2

def time_ms(distance_px, width_px, a=50, b=150):     # a and b are typical made-up constants
    return a + b * log2(distance_px / width_px + 1)

for name, dist, width in [("small far 'Pay' button", 600, 24),
                          ("big near 'Pay' button", 200, 96),
                          ("tiny 'x' close icon", 400, 12)]:
    print(f"{name:24}: about {time_ms(dist, width):4.0f} ms to reach")
```

**What you should see:** Bigger, closer buttons are faster to hit, and tiny targets are slow and error-prone, especially on phones. This is why main actions get large buttons.

```text
small far 'Pay' button  : about  755 ms to reach
big near 'Pay' button   : about  294 ms to reach
tiny 'x' close icon     : about  815 ms to reach
```

## Tools you will meet

- Figma
- Penpot
- Paper and pencil

## Where it can lead

- UX designer
- Product designer
- UX researcher

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The information capacity of the human motor system in controlling the amplitude of movement](https://doi.org/10.1037/h0055392) (Fitts, 1954). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [The magical number seven, plus or minus two](https://doi.org/10.1037/h0043158) (Miller, 1956). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *The Design of Everyday Things* (Norman, first published 1988). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
