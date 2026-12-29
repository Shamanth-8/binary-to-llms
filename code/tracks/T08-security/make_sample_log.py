"""
Track 8, build-along (c), part 2a: generate a FAKE auth log to practise on.

It writes lines that look like Linux /var/log/auth.log (sshd) entries. All the IP
addresses come from the documentation ranges (192.0.2.x, 198.51.100.x, 203.0.113.x)
that are reserved for examples and never belong to a real machine.

Usage:
    python3 make_sample_log.py                  # writes sample_auth.log
    python3 make_sample_log.py --out my.log --seed 7
"""

import argparse
import random
from datetime import datetime, timedelta

USERS = ["student", "deploy", "ubuntu"]
GUESSED_USERS = ["root", "admin", "test", "oracle", "pi", "guest"]
NORMAL_IPS = ["192.0.2.10", "192.0.2.11", "198.51.100.20"]
NOISY_IPS = ["203.0.113.66", "203.0.113.99"]  # these will "brute force"


def line(ts: datetime, msg: str, pid: int) -> str:
    return f"{ts.strftime('%b %d %H:%M:%S')} lab-server sshd[{pid}]: {msg}"


def generate(seed: int) -> list[str]:
    rng = random.Random(seed)
    t = datetime(2026, 12, 27, 9, 0, 0)
    out = []
    for _ in range(40):                                # ordinary daytime logins
        t += timedelta(seconds=rng.randint(20, 300))
        ip, user = rng.choice(NORMAL_IPS), rng.choice(USERS)
        if rng.random() < 0.15:                        # people mistype passwords too
            out.append(line(t, f"Failed password for {user} from {ip} port {rng.randint(40000, 65000)} ssh2", rng.randint(1000, 9999)))
            t += timedelta(seconds=rng.randint(3, 15))
        out.append(line(t, f"Accepted password for {user} from {ip} port {rng.randint(40000, 65000)} ssh2", rng.randint(1000, 9999)))
    for ip in NOISY_IPS:                               # a burst of guesses
        t += timedelta(minutes=rng.randint(5, 30))
        for _ in range(rng.randint(12, 25)):
            t += timedelta(seconds=rng.randint(1, 4))
            user = rng.choice(GUESSED_USERS)
            prefix = "invalid user " if user not in USERS else ""
            out.append(line(t, f"Failed password for {prefix}{user} from {ip} port {rng.randint(40000, 65000)} ssh2", rng.randint(1000, 9999)))
    # The worrying case: after the guessing, one noisy IP gets in (a weak password).
    t += timedelta(seconds=5)
    out.append(line(t, f"Accepted password for deploy from {NOISY_IPS[-1]} port {rng.randint(40000, 65000)} ssh2", rng.randint(1000, 9999)))
    out.sort(key=lambda s: datetime.strptime("2026 " + s[:15], "%Y %b %d %H:%M:%S"))
    return out


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--out", default="sample_auth.log")
    p.add_argument("--seed", type=int, default=42)
    a = p.parse_args()
    lines = generate(a.seed)
    with open(a.out, "w") as f:
        f.write("\n".join(lines) + "\n")
    print(f"Wrote {len(lines)} lines to {a.out}")
