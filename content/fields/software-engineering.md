---
name: "Software engineering"
floor: craft
languages: [java, csharp, python, typescript]
books: [M13, M9]
order: 60
---

Building software with other people that still works years later.

## What it is

Writing code is one part. Engineering adds agreeing what to build, designing it clearly, reviewing each other's work and changing it safely later. Most of a program's cost comes after its first release.

> **Real-life example:** Anyone can put up a tent. A bridge needs plans, checks and maintenance.

## The main ideas

- **Requirements:** what people need
- **Clean code:** easy for the next person
- **Code review:** a second pair of eyes
- **Refactoring:** tidy without changing behaviour
- **Technical debt:** shortcuts you pay for later

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Finish small projects
2. Learn Git well
3. Work in a team
4. Review code
5. Look after something for a year

**Build this first:** Take an old project, add tests and tidy it without breaking it.

### Level 2: Confident

- Work with branches and reviews
- Write readable tests
- Refactor in small steps

### Level 3: Advanced

- Design for change
- Lead a small project
- Modernise old code

### Level 4: Master's level

- Empirical software engineering
- Mining repositories
- Program comprehension

**A master's-size project:** Test one common belief about good code using data from open-source projects.

## Learn it, level by level

**1. Beginner.** Software engineering is building software with other people that still works years later. Code is read far more often than it is written, so clarity beats cleverness.

**2. Confident.** Core habits: version control, small focused functions, meaningful names, **automated tests**, code review, and writing down decisions. Learn to break a big task into small changes that each keep the program working.

**3. Advanced.** Advanced work: design principles (cohesion, coupling, SOLID), refactoring safely, managing technical debt, estimation, and working in a team process such as Scrum or Kanban.

**4. Master's level.** Master's level: empirical software engineering research, large-scale codebases, and how AI coding tools change the work.

## See it in code

```python
import unittest

def gst_inclusive(price, rate=0.18):
    """Price including GST, rounded to the paisa."""
    if price < 0:
        raise ValueError("price cannot be negative")
    return round(price * (1 + rate), 2)

class TestGst(unittest.TestCase):
    def test_standard_rate(self):
        self.assertEqual(gst_inclusive(100), 118.0)
    def test_other_rate(self):
        self.assertEqual(gst_inclusive(200, rate=0.05), 210.0)
    def test_negative_rejected(self):
        with self.assertRaises(ValueError):
            gst_inclusive(-1)

result = unittest.TextTestRunner(verbosity=0).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestGst))
print("all tests passed" if result.wasSuccessful() else "some tests failed")
```

**What you should see:** Three tests run and pass. When someone changes `gst_inclusive` later, these tests say at once whether they broke it. That safety net is what lets teams change code with confidence.

```text
all tests passed
```

## Tools you will meet

- Git
- An issue tracker
- A linter
- Design documents

## Where it can lead

- Software engineer
- Tech lead
- Engineering manager

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [On the criteria to be used in decomposing systems into modules](https://doi.org/10.1145/361598.361623) (Parnas, 1972). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [No Silver Bullet: Essence and Accidents of Software Engineering](https://doi.org/10.1109/mc.1987.1663532) (Brooks, 1987). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *The Mythical Man-Month* (Brooks, first published 1975). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
