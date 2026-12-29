---
name: "Digital forensics and incident response"
floor: security
languages: [python, powershell, bash]
books: [T8, M8]
order: 56
---

Working out what happened after an attack.

## What it is

When something goes wrong, responders stop the damage, collect evidence without changing it and rebuild the story from logs, files and memory. Careful notes matter, because the evidence may end up in court.

> **Real-life example:** A detective photographs the room before touching anything.

## The main ideas

- **Chain of custody:** who handled the evidence
- **Disk image:** an exact copy to examine
- **Timeline:** what happened, in order
- **Containment:** stop it spreading
- **Lessons learned:** prevent the next one

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Learn how files and logs work
2. Examine a practice image
3. Build a timeline
4. Write a report
5. Practise a drill with friends

**Build this first:** Solve a free practice case and present your timeline.

### Level 2: Confident

- Build a timeline from logs
- Recover deleted files
- Keep evidence notes

### Level 3: Advanced

- Memory analysis
- Cloud and phone evidence
- Lead a practice incident

### Level 4: Master's level

- Reliability of forensic methods
- Anti-forensics
- Large-scale triage

**A master's-size project:** Test two forensic tools on images where you know the truth and publish their error rates.

## Learn it, level by level

**1. Beginner.** Digital forensics works out what happened after an incident, in a way that would stand up in court. First rule: **preserve the evidence**. Copy disks and memory, record a hash of every copy, and work only on the copies.

**2. Confident.** Evidence lives in logs, file timestamps, browser history, memory and network captures. You build a **timeline** of events and keep a **chain of custody**: who handled each item, when and why.

**3. Advanced.** Advanced work: memory analysis (finding running malware that never touched the disk), cloud and mobile forensics, log correlation across many systems, and writing clear reports for managers and lawyers.

**4. Master's level.** Master's level: anti-forensics and how to detect it, large-scale automated triage, research on new device types, and the legal rules for evidence in different countries.

## See it in code

```python
import hashlib, os, tempfile, time

# Make a pretend evidence file, record its hash, then check it later.
folder = tempfile.mkdtemp()
evidence = os.path.join(folder, "login.log")
with open(evidence, "w") as f:
    f.write("09:01 asha login ok\n09:07 admin login FAILED\n09:08 admin login FAILED\n09:09 admin login ok\n")

def sha256(path):
    with open(path, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()

recorded = sha256(evidence)
print("hash recorded at collection:", recorded[:20], "...")
print("modified time:", time.ctime(os.path.getmtime(evidence)))

with open(evidence) as f:
    timeline = [line.split(maxsplit=1) for line in f]
for when, what in timeline:
    flag = "  <-- look here" if "admin login ok" in what else ""
    print(when, what.strip(), flag)
print("evidence unchanged:", sha256(evidence) == recorded)
```

**What you should see:** A recorded hash, a timeline where two failed admin logins are followed by a success (worth a closer look), and proof the evidence file was not altered during analysis.

```text
hash recorded at collection: e18e7dd03b5d130b7d1e ...
modified time: Tue Dec 29 12:31:45 2026
09:01 asha login ok 
09:07 admin login FAILED 
09:08 admin login FAILED 
09:09 admin login ok   <-- look here
evidence unchanged: True
```

## Tools you will meet

- Autopsy
- Volatility
- Wireshark
- Plaso

## Where it can lead

- Forensic analyst
- Incident responder
- Security operations analyst

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Digital forensics research: The next 10 years](https://doi.org/10.1016/j.diin.2010.05.009) (Garfinkel, 2010). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. *The Art of Memory Forensics* (Ligh, Case, Levy and Walters, first published 2014). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
