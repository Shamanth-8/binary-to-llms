---
name: "Mobile DevOps"
floor: cloud
languages: [ruby, kotlin, swift, bash]
books: [T3, T9]
order: 51
---

Building, signing and releasing phone apps without the stress.

## What it is

Phone apps must be signed with secret keys, tested on many devices and approved by a store. A mistake cannot be undone at once, because users update when they like. Automation makes each release boring, which is the aim.

> **Real-life example:** Posting a parcel abroad: the right label, the customs form, and no way to call it back.

## The main ideas

- **Code signing:** proving the app is yours
- **Beta track:** a small group goes first
- **Staged rollout:** a few users, then more
- **Crash report:** what went wrong on real phones

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Build from the command line
2. Run tests on every push
3. Sign safely
4. Send a beta
5. Release in stages

**Build this first:** Send a test version to your own phone every time you push.

### Level 2: Confident

- Build and test on every push
- Keep signing keys safe
- Send test versions

### Level 3: Advanced

- Staged releases with automatic stop
- Device farms
- Shrink and speed up builds

### Level 4: Master's level

- Research on app releases and reviews
- Reproducible builds
- Update security

**A master's-size project:** Study the release notes and ratings of thirty apps and test whether faster releases hurt quality.

## Learn it, level by level

**1. Beginner.** Mobile DevOps is the build and release side of phone apps. Unlike a website, you cannot fix a phone app instantly: every release goes through app stores, and users update when they choose.

**2. Confident.** Learn automated builds for Android and iOS, **code signing**, running tests on emulators and real devices, and staged releases to a small percentage of users first. Version numbers and changelogs matter.

**3. Advanced.** Advanced work: CI on cloud device farms, crash reporting and analytics, feature flags to switch features without a new release, over-the-air updates where allowed, and app-size budgets.

**4. Master's level.** Master's level: large-scale release engineering for apps with millions of users, experimentation platforms and reliability measurement.

## See it in code

```python
import random
random.seed(9)

# A staged rollout: release to more users only while the crash rate stays low.
stages, limit = [1, 5, 20, 50, 100], 0.5          # percent of users, max crash rate in percent
true_crash_rate = 0.3                              # unknown to the team in real life
for pct in stages:
    users = pct * 2_000
    crashes = sum(random.random() < true_crash_rate / 100 for _ in range(users))
    rate = 100 * crashes / users
    print(f"{pct:3}% of users: crash rate {rate:.2f}%")
    if rate > limit:
        print("halt the rollout and fix"); break
else:
    print("fully released")
```

**What you should see:** The release widens step by step while crashes stay under the limit. Raise `true_crash_rate` to 0.8 and watch the rollout stop early, protecting most users.

```text
  1% of users: crash rate 0.30%
  5% of users: crash rate 0.36%
 20% of users: crash rate 0.31%
 50% of users: crash rate 0.28%
100% of users: crash rate 0.32%
fully released
```

## Tools you will meet

- fastlane
- GitHub Actions
- Firebase
- TestFlight

## Where it can lead

- Mobile release engineer
- Mobile platform engineer
- Android or iOS developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Reproducible Builds: Increasing the Integrity of Software Supply Chains](https://arxiv.org/abs/2104.06020) (Lamb and others, 2022). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [A Survey of App Store Analysis for Software Engineering](https://doi.org/10.1109/tse.2016.2630689) (Martin and others, 2017). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
