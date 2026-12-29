---
name: "Ethical hacking and penetration testing"
floor: security
languages: [python, bash, c, ruby]
books: [T8]
order: 54
---

Breaking in with permission, so the owner can fix it.

## What it is

A penetration tester agrees the rules in writing, looks for ways in, and then explains how to close them. Permission is what separates this job from a crime. Practise only on your own machines or on sites built for training.

> **Real-life example:** A locksmith hired to test the locks of a new building before anyone moves in.

## The main ideas

- **Scope:** what you are allowed to test
- **Reconnaissance:** learning about the target
- **Vulnerability:** the weak spot
- **Report:** the real product of the job
- **Responsible disclosure:** telling the owner first

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Linux and networks
2. Practice labs
3. Web weaknesses
4. Write clear reports
5. Entry-level certificates

**Build this first:** Finish the first ten levels of OverTheWire Bandit and write up each one.

### Level 2: Confident

- Solve guided practice labs
- Map a practice network
- Write a clear finding

### Level 3: Advanced

- Attack paths in a lab company network
- Web and mobile testing
- Write your own tools

### Level 4: Master's level

- New classes of weakness
- Hardware and radio
- Ethics and law of disclosure

**A master's-size project:** In your own lab, reproduce one published weakness and write the best defence guide you can.

## Learn it, level by level

**1. Beginner.** Ethical hackers break in **with written permission**, so the owner can fix the holes before criminals find them. Testing anything you do not own or have permission for is a crime. Practise on your own machine or on legal training sites.

**2. Confident.** Learn networks (IP, ports, TCP), Linux and the web first. A test has stages: **reconnaissance**, **scanning** (which services are open), finding **vulnerabilities**, proving impact safely, and **reporting** clearly with fixes.

**3. Advanced.** Advanced work: web application testing (authentication, access control, injection), Active Directory attacks, privilege escalation, writing your own tools, and responsible disclosure and bug bounties.

**4. Master's level.** Master's level: exploit development, fuzzing, red-team operations that test detection, and research on new attack classes.

## See it in code

```python
import socket, threading, http.server

# Start a tiny web server on YOUR OWN machine, then scan only 127.0.0.1.
server = http.server.HTTPServer(("127.0.0.1", 0), http.server.SimpleHTTPRequestHandler)
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()

def is_open(p):
    with socket.socket() as s:
        s.settimeout(0.2)
        return s.connect_ex(("127.0.0.1", p)) == 0

found = [p for p in range(port - 3, port + 4) if is_open(p)]
print(f"open ports on 127.0.0.1 near {port}:", found)
server.shutdown()
```

**What you should see:** The scanner finds the one port the test server opened. This is the idea behind tools like Nmap. Use it only on machines you own or have written permission to test.

```text
open ports on 127.0.0.1 near 38769: [38769]
```

## Tools you will meet

- Kali Linux
- Nmap
- Burp Suite
- Hack The Box
- OverTheWire

## Where it can lead

- Penetration tester
- Security consultant
- Red team member

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The Geometry of Innocent Flesh on the Bone](https://doi.org/10.1145/1315245.1315313) (Shacham, 2007). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Reflections on trusting trust](https://doi.org/10.1145/358198.358210) (Thompson, 1984). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Hacking: The Art of Exploitation* (Erickson, first published 2003). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
