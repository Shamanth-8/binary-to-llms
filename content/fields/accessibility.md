---
name: "Accessibility"
floor: web-and-apps
languages: [html, css, javascript]
books: [T1]
order: 12
---

Software that works for everyone, including people with disabilities.

## What it is

Some people listen to a page through a screen reader, use only a keyboard, or need larger text and strong contrast. Accessible design plans for that from the beginning. It is a legal duty in many places, and it improves the product for everybody.

> **Real-life example:** A ramp helps wheelchair users, and also parents with prams and people with suitcases. Captions do the same for video.

## The main ideas

- **Semantic HTML:** use a real button for a button
- **Alt text:** words for a picture
- **Contrast:** text that stands out
- **Keyboard access:** everything works without a mouse
- **WCAG:** the shared checklist

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Use a site with only the keyboard
2. Try a screen reader
3. Fix headings, labels and contrast
4. Learn the WCAG basics

**Build this first:** Check your own website and fix the five worst problems.

### Level 2: Confident

- Fix labels, headings and focus order
- Test with a screen reader
- Check contrast and zoom

### Level 3: Advanced

- Build accessible custom widgets
- Test with disabled people and pay them
- Add checks to every release

### Level 4: Master's level

- Research methods with disabled participants
- Automatic captions and descriptions and their limits
- Law and standards

**A master's-size project:** With disabled testers, find out which problems automatic checkers miss on ten public websites.

## Learn it, level by level

**1. Beginner.** Accessibility means everyone can use your product, including people who are blind, have low vision, are deaf, cannot use a mouse, or have cognitive differences. In India and many countries, public services are required to be accessible.

**2. Confident.** Start with the basics: real HTML elements (a `button`, not a clickable `div`), text alternatives for images, labels for every form field, enough colour **contrast**, and everything usable by keyboard alone. Test with a screen reader.

**3. Advanced.** Advanced work: the WCAG guidelines, ARIA used carefully, focus management in apps, captions and transcripts, automated checks in CI plus manual testing with disabled users.

**4. Master's level.** Master's level: assistive technology research, accessible data visualisation and cognitive accessibility.

## See it in code

```python
# WCAG contrast check: is this text readable on this background?
def luminance(hex_colour):
    rgb = [int(hex_colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]

def contrast(fg, bg):
    l1, l2 = sorted([luminance(fg), luminance(bg)], reverse=True)
    return (l1 + 0.05) / (l2 + 0.05)

for fg, bg in [("#000000", "#ffffff"), ("#767676", "#ffffff"), ("#aaaaaa", "#ffffff"), ("#ffffff", "#ff9933")]:
    ratio = contrast(fg, bg)
    print(f"{fg} on {bg}: {ratio:5.2f}:1  {'passes' if ratio >= 4.5 else 'FAILS'} AA for normal text")
```

**What you should see:** Black on white passes easily, mid-grey just passes at 4.5:1, light grey fails, and white on saffron fails too. Automated checks catch these before users struggle.

```text
#000000 on #ffffff: 21.00:1  passes AA for normal text
#767676 on #ffffff:  4.54:1  passes AA for normal text
#aaaaaa on #ffffff:  2.32:1  FAILS AA for normal text
#ffffff on #ff9933:  2.13:1  FAILS AA for normal text
```

## Tools you will meet

- NVDA or VoiceOver
- axe
- Lighthouse
- Your keyboard

## Where it can lead

- Accessibility specialist
- Front-end developer
- QA engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Ability-Based Design: Concept, Principles and Examples](https://doi.org/10.1145/1952383.1952384) (Wobbrock and others, 2011). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *A Web for Everyone* (Horton and Quesenbery, first published 2014). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
