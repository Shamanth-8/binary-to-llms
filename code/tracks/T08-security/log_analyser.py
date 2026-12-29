"""
Track 8, build-along (c), part 2b: flag repeated failed logins in an auth log.

This is the core idea behind tools like fail2ban and the first rule most SOC
analysts learn: many failures from one source in a short time is suspicious.

Usage:
    python3 make_sample_log.py
    python3 log_analyser.py sample_auth.log
    python3 log_analyser.py sample_auth.log --threshold 5 --window 60
"""

import argparse
import re
from collections import defaultdict, deque
from datetime import datetime

FAILED = re.compile(
    r"^(?P<ts>\w{3} [ \d]\d \d\d:\d\d:\d\d) \S+ sshd\[\d+\]: "
    r"Failed password for (?:invalid user )?(?P<user>\S+) from (?P<ip>[\d.:a-fA-F]+)"
)
ACCEPTED = re.compile(r"Accepted \S+ for (?P<user>\S+) from (?P<ip>[\d.:a-fA-F]+)")


def parse_ts(text: str, year: int = 2026) -> datetime:
    return datetime.strptime(f"{year} {text}", "%Y %b %d %H:%M:%S")


def analyse(path: str, threshold: int, window: int) -> None:
    failures = defaultdict(list)        # ip -> [(time, user), ...]
    successes = defaultdict(list)       # ip -> [user, ...]
    with open(path) as f:
        for raw in f:
            m = FAILED.search(raw)
            if m:
                failures[m["ip"]].append((parse_ts(m["ts"]), m["user"]))
                continue
            m = ACCEPTED.search(raw)
            if m:
                successes[m["ip"]].append(m["user"])

    print(f"{'IP':<16} {'fails':>5}  {'max in window':>13}  users tried")
    alerts = []
    for ip, events in sorted(failures.items(), key=lambda kv: -len(kv[1])):
        recent: deque = deque()
        worst = 0
        for ts, _ in events:            # sliding window over time
            recent.append(ts)
            while (ts - recent[0]).total_seconds() > window:
                recent.popleft()
            worst = max(worst, len(recent))
        users = sorted({u for _, u in events})
        flag = worst >= threshold
        print(f"{ip:<16} {len(events):>5}  {worst:>13}  {', '.join(users)[:40]}{'   <-- ALERT' if flag else ''}")
        if flag:
            alerts.append((ip, worst, users))

    print()
    if not alerts:
        print(f"No source had {threshold}+ failures within {window}s.")
    for ip, worst, users in alerts:
        print(f"ALERT: {ip} failed {worst} times within {window}s, trying {len(users)} usernames.")
        if successes.get(ip):
            print(f"       and later logged in successfully as {successes[ip]}. Investigate first!")
    print("\nNext steps a SOC analyst would take: check if the IP is known, look for any "
          "successful login from it, and block it (firewall or fail2ban) if it is hostile.")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description="Flag brute-force style login failures.")
    p.add_argument("logfile")
    p.add_argument("--threshold", type=int, default=5, help="failures that trigger an alert")
    p.add_argument("--window", type=int, default=60, help="window size in seconds")
    a = p.parse_args()
    analyse(a.logfile, a.threshold, a.window)
