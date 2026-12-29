# Track T8: Ethical hacking and cybersecurity

**For:** anyone who has played a CTF or a security hackathon and wants to learn the field properly, from the rules to a first job · **Before this:** [Lesson 8](../main-path/08-operating-systems.md), [Lesson 10](../main-path/10-the-internet-and-the-web.md), [Lesson 4](../main-path/04-hands-on-assembly.md) · **Time:** about 45 minutes to read, plus 3 to 4 hours for the build-alongs

## What you'll be able to do

- Explain the legal and ethical rules of security testing, including India's IT Act 2000
- Tell the story of the field, from phone phreaks to ransomware, cloud and AI
- Name the main career paths (SOC, pentest, AppSec, cloud, GRC, DFIR) and what each needs
- Set up a safe home lab with a deliberately vulnerable target
- Build three small tools on your own machine: a localhost port checker, a vulnerable-then-fixed web app, and a failed-login detector
- Use AI tools in security work without leaking data or trusting them blindly

All code is in [code/tracks/T08-security/](../../../code/tracks/T08-security/README.md).

---

## 0. The rules first

Hacking skills are the same skills whether you are protecting a system or breaking into one. The only thing that makes it *ethical* hacking is **permission**. Learn these rules before anything else.

1. **Only test what you own, or what you have written permission to test.** "It was on the internet" is not permission. A signed letter or a bug bounty programme's published rules is.
2. **Stay inside the scope.** A pentest contract or bounty programme lists exactly which domains, IPs and apps are in scope, what you may do (for example, no denial of service, no social engineering) and when. Anything outside it is off limits, even if it belongs to the same company.
3. **Know the law.** In India, the **Information Technology Act, 2000** covers this. Section 43 makes the person who accesses a computer without permission liable to pay compensation, and Section 66 makes doing it dishonestly or fraudulently a criminal offence that can mean prison of up to three years, a fine, or both. Most countries have similar laws (the US Computer Fraud and Abuse Act of 1986, the UK Computer Misuse Act). Even scanning a stranger's server "just to see" can get you into trouble.
4. **So stay in labs.** Your own virtual machines, intentionally vulnerable apps you run yourself, and platforms that give you permission (TryHackMe, Hack The Box, PortSwigger Academy, CTFs).
5. **Report what you find, responsibly.** If you stumble on a real bug, do not exploit it further, do not copy data, and do not post it publicly. Report it to the owner through their security contact (look for a `/.well-known/security.txt` file or a "responsible disclosure" page). In India you can also report to **CERT-In**, the national computer emergency response team. Give them time to fix it before you talk about it. This is called **responsible** or **coordinated disclosure**.
6. **Bug bounty programmes** turn this into paid work. Companies publish a scope and rules on platforms like HackerOne, Bugcrowd and Intigriti (or on their own sites) and pay for valid reports. Read every rule before you start; breaking one can void the reward and your legal cover.

> **Rule of thumb:** if you would not be comfortable showing a judge the written permission for what you are about to type, do not type it.

## 1. How this field got here

| When | What happened | Why it matters |
|---|---|---|
| 1950s to 1970s | **Phone phreaking**: people found that a 2600 Hz tone could control the US phone network. "Blue boxes" made the tones | The first hackers explored systems out of curiosity; the network trusted signals it should not have |
| 1960s to 1980s | **Hacker culture** at MIT and elsewhere: "hacker" meant a clever builder. Magazines like *Phrack* (1985) and *2600* shared knowledge | The split between curious hackers and criminal "crackers" starts here |
| 1988 | **Morris worm**: a Cornell student's program spread across the early internet, slowing or crashing thousands of machines (often estimated at about 10% of the roughly 60,000 connected) | First big internet incident. It led to **CERT/CC**, the first computer emergency response team |
| Late 1980s to 1990s | **Firewalls**: packet filters, then commercial products like Check Point FireWall-1 (1994). Antivirus becomes a business | "Build a wall around the network" defence, the perimeter model |
| 1995, 1996 | Netscape's bug bounty; DEF CON starts its **CTF** contest | Paid bug hunting and legal hacking competitions begin |
| 2001 | **OWASP** (Open Worldwide Application Security Project) founded. First **OWASP Top 10** of web risks in 2003, updated regularly since (2021 and 2025 are the latest editions) | A free, shared list of the most common web app bugs. Broken access control tops both recent lists |
| 2003 | **Metasploit** released by H. D. Moore | A free framework that packaged known exploits for testers. Pentesting becomes a repeatable profession |
| 2006 to 2013 | **BackTrack** Linux, then **Kali Linux** (2013, by Offensive Security) | A ready-made Linux with hundreds of security tools |
| 2012 onwards | HackerOne and Bugcrowd launch; the US "Hack the Pentagon" programme (2016) | Bug bounties go mainstream, even for governments |
| 2013 to today | **Ransomware era**: CryptoLocker (2013), WannaCry and NotPetya (2017), Colonial Pipeline (2021). In India, the AIIMS Delhi attack (2022) disrupted hospital systems | Criminals encrypt data and demand payment. Backups, patching and incident response become board-level topics |
| 2010s to today | **Cloud security**: most breaches now come from misconfiguration (public storage buckets, leaked keys, over-powerful accounts) rather than clever exploits | The perimeter disappears. "Identity is the new perimeter" and **zero trust** ("never trust, always verify") replace the castle wall |

Notice the pattern: every new technology (phones, networks, the web, the cloud, now AI) arrives trusting too much, and security catches up later.

## 2. How AI changed it

**AI for defenders**

- **Detection**: machine learning has been used for spam filtering and fraud detection for twenty years (see [Lesson 14](../main-path/14-classic-ai-and-machine-learning.md)). Modern security tools use it to spot unusual logins, traffic and process behaviour.
- **Triage**: a SOC (security operations centre) gets thousands of alerts a day. LLM assistants summarise an alert, pull related logs, and draft a first explanation so the analyst can decide faster.
- **Code review and bug finding**: LLMs review pull requests for injection bugs and leaked secrets. Google's Big Sleep agent reported a real bug in SQLite in 2024, and DARPA's AI Cyber Challenge (2025) had AI systems find and patch bugs automatically.

**AI-era attacks**

- **Phishing at scale**: fluent, personalised scam emails in any language, including Kannada or Hindi, cost almost nothing to write. Spotting bad grammar no longer works.
- **Deepfakes**: in a widely reported 2024 case, an employee in the Hong Kong office of engineering firm Arup transferred about US$25 million after a video call where the "colleagues" were deepfakes. Defence: verify money requests through a second, known channel.
- **Prompt injection** against LLM apps: hidden instructions in a web page, email or PDF that an AI assistant reads and obeys. You met this in [Lesson 20](../main-path/20-tool-use-and-agents.md). It is the number one risk in the **OWASP Top 10 for LLM Applications** (first published 2023, updated for 2025), alongside sensitive information disclosure, supply chain risks, excessive agency (agents with too much permission) and others.

**AI agents in security testing**

Tool-using agents now automate parts of pentesting and bug hunting: run a scanner, read the output, try the next step. Some companies report agents finding valid bounty bugs. They do best on well-known bug classes and wide, repetitive coverage.

**What still needs a human**

- Deciding what is **in scope** and **legal**, and stopping when something feels wrong
- Understanding **business logic** ("a user should never be able to approve their own refund") that no scanner knows about
- **Judging impact**: is this a real risk to this company, or a false positive?
- Writing a clear report, explaining risk to a manager, handling an incident calmly
- Being **accountable**: an AI tool cannot sign a pentest report

## 3. The map of the field

| Area | What they do | First skills to build |
|---|---|---|
| **Blue team / SOC** | Watch alerts and logs, detect attacks, respond in the first minutes | Networking, Linux and Windows logs, a SIEM (Splunk, Elastic, Microsoft Sentinel, Wazuh), MITRE ATT&CK |
| **Red team / pentest (VAPT)** | Attack systems *with permission* to find weaknesses before criminals do. In India, pentesting is usually called **VAPT** (vulnerability assessment and penetration testing) | Networking, Linux, web basics, Burp Suite, nmap, scripting, report writing |
| **AppSec (application security)** | Find and fix bugs in code; secure the build pipeline (DevSecOps) | A programming language well, OWASP Top 10, code review, SAST/DAST tools, threat modelling |
| **Cloud security** | Secure AWS, Azure and GCP accounts: identity, keys, network rules, misconfigurations | One cloud provider deeply, IAM, Terraform, containers ([Lesson 13](../main-path/13-how-modern-software-is-built.md)) |
| **GRC (governance, risk, compliance)** | Policies, audits and standards: ISO 27001, SOC 2, India's DPDP Act 2023 | Clear writing, risk thinking, knowing the standards; less coding |
| **DFIR (digital forensics and incident response)** | Investigate what happened after a breach and clean it up | OS internals ([Lesson 8](../main-path/08-operating-systems.md)), memory and disk forensics, log analysis, calm under pressure |

Your AI/ML background fits best with **AppSec**, **detection engineering** (a blue team role writing detection rules and models), and the new field of **AI security** (red teaming LLM apps, defending against prompt injection).

## 4. Roadmap

Security sits on top of everything else. Skip the foundations and you will copy commands without understanding them.

1. **Networking**: IP, ports, TCP vs UDP, DNS, HTTP, TLS ([Lesson 10](../main-path/10-the-internet-and-the-web.md)). Learn to read traffic in Wireshark.
2. **Linux**: the terminal, files and permissions, processes, services, logs ([Lesson 8](../main-path/08-operating-systems.md)). Start with **OverTheWire Bandit**, a free game played over SSH.
3. **Python and bash**: automate the boring parts. You already know Python; learn `socket`, `requests`, `subprocess` and regular expressions.
4. **Web basics**: HTML, JavaScript, cookies, sessions, APIs, SQL ([Lesson 11](../main-path/11-data-databases-and-sql.md)).
5. **Low-level basics** (optional at first): how memory and the stack work ([Lesson 4](../main-path/04-hands-on-assembly.md)) explains buffer overflows and reverse engineering later.
6. **Then security**: the OWASP Top 10, common network attacks, privilege escalation, detection.

**Free labs** (all legal, because the owners give you permission):

| Lab | Good for |
|---|---|
| **TryHackMe** | Guided beginner paths, browser-based machines |
| **Hack The Box** | Harder machines, closer to real pentests (Starting Point is beginner-friendly) |
| **OverTheWire Bandit** | Linux command line basics |
| **PortSwigger Web Security Academy** | The best free web security course, from the makers of Burp Suite |
| **picoCTF** | Beginner CTF from Carnegie Mellon University, with a practice gym |

**Certifications** are optional but help get past HR filters in India. Common choices, roughly in order: **CompTIA Security+** (broad fundamentals), **eJPT** (entry-level practical pentest), **CEH** (often listed in Indian job posts), and **OSCP** (hard, hands-on, highly respected for pentest roles). Blue team learners look at Security Blue Team or vendor SIEM certificates. Do labs first; a certificate without skills shows in the first interview.

## 5. Build your own lab

The goal: a target you are allowed to attack, on a network that cannot reach anyone else.

**Option A: virtual machines (the classic lab)**

1. Install **VirtualBox** (free) and the official **Kali Linux** VirtualBox image from kali.org: your attacking machine.
2. Add a vulnerable target VM, such as **Metasploitable 2** or one from **VulnHub**.
3. Set both VMs' network to **Host-only** or **Internal Network**, never "Bridged", which puts them on your real, shared Wi-Fi.
4. Take a **snapshot** first so you can roll back.

**Option B: Docker (lighter, good for web security)**

Run a deliberately vulnerable web app bound to your own machine only:

```bash
# OWASP Juice Shop: a modern vulnerable shop with 100+ challenges
docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop
# open http://127.0.0.1:3000

# DVWA (Damn Vulnerable Web Application): classic PHP bugs with difficulty levels
docker run --rm -p 127.0.0.1:8080:80 vulnerables/web-dvwa
# open http://127.0.0.1:8080
```

The `127.0.0.1:` before the port matters. Without it, Docker publishes the port on every network interface, so anyone on your hostel or office Wi-Fi could reach a vulnerable app running on your laptop. Stop the containers (`Ctrl+C`) when you finish.

**Lab rules**: never expose a vulnerable app to the internet, never run it on a shared server, and keep your real files and passwords out of the lab VMs.

## 6. Build along (a): a localhost port checker

Every networked program listens on a **port** (a number from 1 to 65535): SSH on 22, HTTPS on 443, a Flask dev server on 5000. A **port scanner** tries to connect to many ports to see which are open. On your own machine this is a useful health check: "what is listening that I forgot about?"

`port_checker.py` does a full TCP connect to each port on **127.0.0.1 only**:

```python
ALLOWED_HOSTS = {"127.0.0.1", "::1", "localhost"}

def refuse_if_not_local(host: str) -> str:
    if host not in ALLOWED_HOSTS:
        print(f"Refusing to check '{host}'. This tool only checks your own machine.")
        sys.exit(2)
    return host

def is_open(host: str, port: int, timeout: float = 0.3) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(timeout)
        return s.connect_ex((host, port)) == 0   # 0 means the handshake succeeded
```

Try it:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 &   # start something to find
python3 port_checker.py --ports 7990-8010         # finds 8000/tcp open
python3 port_checker.py --host example.com        # refuses, on purpose
kill %1
```

**What nmap does, conceptually.** **nmap** (1997) is the standard scanner used by pentesters and network admins, *on networks they are authorised to test*. Compared with our script, it:

- can send only the first packet of the TCP handshake (a **SYN scan**), which is faster, and checks many ports in parallel
- **fingerprints services and the OS** from banners and small differences in replies ("this is OpenSSH 9.6 on Linux")
- runs scripts (the Nmap Scripting Engine) that check for known issues

The idea is the same as our 30 lines of Python: knock on doors and note which ones answer. On your own machine, `ss -tlnp` (Linux) or `netstat -ano` (Windows) shows the same information from the inside, including which program owns each port.

## 7. Build along (b): a vulnerable app, then the fix

`vuln_app/` is a tiny Flask app that is **broken on purpose**. Each bug has a `/vuln/...` route and a `/safe/...` twin, so you can attack one and compare it with the fix. It listens on `127.0.0.1` only and runs with `debug=False`. Never deploy it.

### SQL injection

The vulnerable login pastes your input straight into the SQL string:

```python
# VULNERABLE: never do this
query = (f"SELECT username, secret_note FROM users "
         f"WHERE username = '{username}' AND pw_sha256 = '{pw_hash}'")
conn.execute(query)
```

Type the username `admin' --` and any password. The query becomes:

```sql
SELECT username, secret_note FROM users WHERE username = 'admin' --' AND pw_sha256 = '...'
```

The quote closes the string, and `--` starts a SQL comment, so the password check disappears. You are logged in as admin. Similarly, searching for `' OR '1'='1` makes the `WHERE` clause always true and leaks every row.

The fix is a **parameterised query**. The `?` placeholder sends the input to the database as data, never as code:

```python
# FIXED
row = conn.execute("SELECT username, secret_note, pw_salt, pw_scrypt "
                   "FROM users WHERE username = ?", (username,)).fetchone()
```

Now `admin' --` is just a strange username that does not exist. ORMs like SQLAlchemy and Django use parameters for you; the bug comes back when people build SQL with f-strings "just this once". Run `python3 vuln_app/selftest.py` to see both versions side by side without a browser.

### Cross-site scripting (XSS)

The vulnerable greeting puts your input into HTML unchanged:

```python
# VULNERABLE
name = request.args.get("name", "friend")
return f"<h2>Hello, {name}!</h2>"
```

Visit `http://127.0.0.1:5000/vuln/hello?name=<script>alert('XSS')</script>` and a pop-up appears: your input ran as JavaScript in the page. A real attacker would send a victim a link that steals their session cookie or acts as them.

The fix is **output escaping**, plus a Content Security Policy as a second layer:

```python
# FIXED
from markupsafe import escape
resp = app.make_response(f"<h2>Hello, {escape(name)}!</h2>")   # < becomes &lt; and so on
resp.headers["Content-Security-Policy"] = "default-src 'self'; script-src 'self'"
```

Flask's Jinja templates escape automatically; XSS sneaks in where someone builds HTML by hand.

**The general lesson**: both bugs come from mixing **data** and **code** in one string. The fix is always to keep them separate: placeholders for SQL, escaping for HTML, argument lists (not shell strings) for `subprocess`. Practise more of these on PortSwigger Academy's SQL injection and XSS labs.

## 8. Build along (c): password hashing and a log analyser

### Why plain SHA-256 is weak for passwords

Sites should never store passwords, only a **hash** (a one-way fingerprint). But not every hash is good for passwords. `password_hashing.py` shows why:

1. **No salt**: the same password always gives the same SHA-256 hash, on every site. Attackers precompute hashes of leaked password lists and look them up.
2. **Too fast**: SHA-256 is designed to be fast. One laptop core does millions per second and a GPU does billions, so guessing every common password takes moments.

The fix is a **salted, deliberately slow** password hash:

- A **salt** is random bytes stored next to each hash, so two users with the same password get different hashes.
- A **work factor** makes each check take tens of milliseconds. Unnoticeable at login, crippling for someone trying billions of guesses.
- Use a library: **argon2id** (OWASP's current first choice), **scrypt** (in Python's standard library as `hashlib.scrypt`) or **bcrypt**. Never invent your own scheme, and compare hashes with `hmac.compare_digest`, not `==`.

```bash
python3 password_hashing.py
```

### Spotting brute force in logs

A **brute-force** attack tries many passwords quickly. On a Linux server, every SSH login attempt is written to `/var/log/auth.log`. Detecting "many failures from one IP in a short time" is one of the first detection rules a SOC analyst learns, and it is what **fail2ban** automates.

`make_sample_log.py` writes a fake auth log (using IP ranges reserved for documentation, so they belong to no one). `log_analyser.py` reads it with a regular expression and a **sliding time window**:

```python
FAILED = re.compile(r"... Failed password for (?:invalid user )?(?P<user>\S+) from (?P<ip>[\d.:a-fA-F]+)")

for ts, _ in events:                          # failures for one IP, in time order
    recent.append(ts)
    while (ts - recent[0]).total_seconds() > window:
        recent.popleft()                       # drop failures older than the window
    worst = max(worst, len(recent))
```

```bash
python3 make_sample_log.py
python3 log_analyser.py sample_auth.log --threshold 5 --window 60
```

It flags both guessing IPs, and warns that one of them **later logged in successfully**. That is the alert a real analyst escalates first. Real SIEMs run thousands of rules like this over billions of log lines.

## 9. Working with AI tools in this field

- **Great uses**: explaining a tool's output ("what does this nmap result mean?"), reviewing your own code for injection bugs, drafting regexes and detection rules, summarising long logs, turning your lab notes into a clear report, and quizzing you before a certification exam.
- **Never paste secrets or client data** into a public AI tool: passwords, API keys, real customer logs, or a client's pentest findings. Under a contract, that can be a data leak in itself. Use sample data or a tool your employer has approved.
- **Verify everything.** AI tools invent flags, mix up tool versions and sometimes suggest commands that are wrong or unsafe. Run commands in your lab first and understand them before you run them anywhere that matters.
- **Permission does not change because an AI typed the command.** If you point an agent at a target, you are responsible for every packet it sends. Keep agents inside the lab and the scope.
- **Build AI security skills**: try prompt injection challenges designed for practice (for example, Lakera's Gandalf game) and read the OWASP Top 10 for LLM Applications. Securing LLM apps is a growing niche where an AI/ML background is a real advantage.

## 10. Jobs and next steps

**Common entry-level titles in India**

- **SOC Analyst L1** (monitoring alerts, often in shifts at MSSPs and large companies' security operations centres)
- **VAPT intern / Junior Penetration Tester** (at security consultancies and CERT-In empanelled auditors)
- **AppSec intern / Product Security intern** (at product companies and startups)
- **Cloud Security Associate**, **GRC Analyst**, **Junior Incident Responder**

**Build a portfolio that proves skills**

1. **CTF writeups** on GitHub or a blog (only for retired machines and finished CTFs, as platforms require).
2. A **home lab blog**: "I built a lab, attacked DVWA, then wrote detection rules for my own attacks." Showing both sides stands out.
3. **Tools you wrote**: extend this track's code (see the exercises in the [code README](../../../code/tracks/T08-security/README.md)).
4. Responsible disclosures or bounty reports, described without sensitive details, and your hackathon projects with the security decisions you made.

**Next steps**: finish OverTheWire Bandit, do the PortSwigger Academy SQL injection and XSS topics, set up Juice Shop and solve ten challenges, then play a beginner CTF like picoCTF with friends.

---

## Key terms

- **Ethical hacking / pentest / VAPT**: authorised testing of a system's security
- **Scope**: the written list of what you may and may not test
- **Responsible (coordinated) disclosure**: privately reporting a bug and giving the owner time to fix it
- **Bug bounty**: a programme that pays for valid security reports within published rules
- **CTF**: capture the flag, a legal hacking competition
- **OWASP Top 10**: the most common web application security risks
- **Port / port scan**: a numbered network door / checking which doors answer
- **SQL injection**: input changes the meaning of a SQL query; fixed with parameterised queries
- **XSS**: input runs as script in a victim's browser; fixed with output escaping and CSP
- **Salt / work factor**: per-password random bytes / deliberate slowness in a password hash
- **SOC / SIEM**: the team that watches for attacks / the system that collects and searches their logs
- **Prompt injection**: hidden instructions that an LLM app mistakes for real ones

## Check yourself

1. Your college's website looks old and you suspect it has SQL injection. What should you do, and what should you not do? Which law applies in India?
2. Explain in your own words why `f"... WHERE username = '{u}'"` is dangerous and what a parameterised query changes.
3. Why is unsalted SHA-256 a poor choice for storing passwords, and what two properties make argon2id or bcrypt better?
4. In `log_analyser.py`, an IP failed 20 times in 60 seconds and then logged in successfully. Why is that worse than 20 failures alone, and what would you do next as a SOC analyst?

**Back to:** [README](../../reference/contents.md)
