# Track 8 code: ethical hacking and cybersecurity (localhost only)

Code for [Track 8: Ethical hacking and cybersecurity](../../../content/books/tracks/T08-ethical-hacking-and-cybersecurity.md).

**Ground rule:** everything here runs against your own machine (127.0.0.1) or files you
generate yourself. Do not point any of it at a host or network you do not own or have
written permission to test.

## Files

| File | What it does | Needs |
|---|---|---|
| `port_checker.py` | Checks which TCP ports are open on 127.0.0.1. Refuses any other host. | Python 3.10+ |
| `vuln_app/app.py` | A deliberately vulnerable Flask app: SQL injection and XSS, each with a FIXED twin route | Flask |
| `vuln_app/db.py` | The database layer: `login_vulnerable` vs `login_fixed`, `search_vulnerable` vs `search_fixed` | Python only |
| `vuln_app/selftest.py` | Shows the SQL injection and its fix in the terminal, no web server needed | Python only |
| `password_hashing.py` | Why unsalted SHA-256 is weak, and what salted slow hashing (scrypt, bcrypt, argon2id) looks like | Python only (bcrypt / argon2 optional) |
| `make_sample_log.py` | Writes a fake sshd auth log using documentation-only IP ranges | Python only |
| `log_analyser.py` | Flags IPs with many failed logins inside a time window (the fail2ban idea) | Python only |

## Quick start

```bash
cd code/tracks/T08-security
python3 -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate

# (a) port checker, own machine only
python3 -m http.server 8000 --bind 127.0.0.1 &       # something to find
python3 port_checker.py --ports 7990-8010
python3 port_checker.py --host example.com           # refuses, on purpose
kill %1

# (b) SQL injection, terminal version
cd vuln_app && python3 selftest.py && cd ..

# (b) the web version
pip install -r requirements.txt
python3 vuln_app/app.py                              # then open http://127.0.0.1:5000

# (c) password hashing and log analysis
python3 password_hashing.py
python3 make_sample_log.py
python3 log_analyser.py sample_auth.log --threshold 5 --window 60
```

## Things to try in the lab app

| Page | Input | What happens |
|---|---|---|
| `/vuln/login` | username `admin' --`, any password | Logs you in as admin. Watch the SQL printed in the terminal. |
| `/safe/login` | the same | "Login failed". The placeholder treats the input as data. |
| `/vuln/search?term=' OR '1'='1` | | Every user's private note is listed |
| `/safe/search?term=' OR '1'='1` | | "no match" |
| `/vuln/hello?name=<script>alert('XSS')</script>` | | A pop-up: your input ran as code |
| `/safe/hello?name=<script>alert('XSS')</script>` | | The text is shown, not run |

## Safety notes

- `app.py` binds to `127.0.0.1` and runs with `debug=False`. Keep it that way. Never expose it
  with a tunnel (ngrok and similar), never deploy it, and stop it when you are done.
- `lab.db` and `sample_auth.log` are throwaway files (listed in `.gitignore`).
- The IPs in the sample log (192.0.2.x, 198.51.100.x, 203.0.113.x) are reserved for
  documentation (RFC 5737), so they never point at a real machine.

## Exercises

1. Add a `/vuln/comment` page that stores comments in the database and shows them to everyone
   (stored XSS). Then fix it with `escape()`.
2. Make `log_analyser.py` also flag a single IP that tries more than 3 different usernames.
3. Add rate limiting to `/safe/login`: after 5 failures from one IP in a minute, return HTTP 429.
4. Swap scrypt for argon2id in `vuln_app/db.py` using `argon2-cffi`.
