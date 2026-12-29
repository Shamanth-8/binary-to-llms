"""
Track 8, build-along (a): a tiny TCP port checker that ONLY checks your own machine.

It refuses any host that is not 127.0.0.1, ::1 or "localhost".
Scanning machines you do not own, or have no written permission to test, can be
an offence (in India under the IT Act 2000, and similar laws elsewhere).

Usage:
    python3 port_checker.py                 # checks ports 1-1024 on 127.0.0.1
    python3 port_checker.py --ports 5000-5010
    python3 port_checker.py --ports 22,80,443,5000,8000
"""

import argparse
import socket
import sys
import time

ALLOWED_HOSTS = {"127.0.0.1", "::1", "localhost"}
MAX_PORTS = 2000  # keep it small and polite, even on your own machine

COMMON_SERVICES = {
    22: "ssh", 25: "smtp", 53: "dns", 80: "http", 443: "https",
    3000: "dev server (Node)", 3306: "mysql", 5000: "dev server (Flask)",
    5432: "postgresql", 6379: "redis", 8000: "dev server (Python)", 8080: "http-alt",
}


def refuse_if_not_local(host: str) -> str:
    """Return the host if it is a loopback name, otherwise exit with a refusal."""
    if host not in ALLOWED_HOSTS:
        print(f"Refusing to check '{host}'. This tool only checks your own machine "
              f"(127.0.0.1, ::1 or localhost).")
        print("To practise on other targets, use a lab you own or a platform that "
              "gives you permission (TryHackMe, Hack The Box).")
        sys.exit(2)
    return host


def parse_ports(spec: str) -> list[int]:
    """Turn '20-25,80,443' into [20, 21, 22, 23, 24, 25, 80, 443]."""
    ports: set[int] = set()
    for part in spec.split(","):
        part = part.strip()
        if "-" in part:
            start, end = (int(x) for x in part.split("-", 1))
            ports.update(range(start, end + 1))
        elif part:
            ports.add(int(part))
    bad = [p for p in ports if not 1 <= p <= 65535]
    if bad:
        raise ValueError(f"Ports must be between 1 and 65535, got {bad[:5]}")
    if len(ports) > MAX_PORTS:
        raise ValueError(f"Please check at most {MAX_PORTS} ports at a time.")
    return sorted(ports)


def is_open(host: str, port: int, timeout: float = 0.3) -> bool:
    """Try a full TCP connection (the 'three-way handshake'). 0 means it connected."""
    family = socket.AF_INET6 if host == "::1" else socket.AF_INET
    try:
        with socket.socket(family, socket.SOCK_STREAM) as s:
            s.settimeout(timeout)
            return s.connect_ex((host, port)) == 0
    except OSError as err:  # e.g. IPv6 switched off on this machine
        print(f"  could not check port {port}: {err}")
        sys.exit(1)


def main() -> None:
    parser = argparse.ArgumentParser(description="Check which TCP ports are open on YOUR machine.")
    parser.add_argument("--host", default="127.0.0.1", help="127.0.0.1, ::1 or localhost only")
    parser.add_argument("--ports", default="1-1024", help="e.g. 1-1024 or 22,80,5000")
    args = parser.parse_args()

    host = refuse_if_not_local(args.host)
    try:
        ports = parse_ports(args.ports)
    except ValueError as err:
        print(f"Bad --ports value: {err}")
        sys.exit(1)

    if host == "::1" and not socket.has_ipv6:
        print("IPv6 is not available in this Python build. Use 127.0.0.1 instead.")
        sys.exit(1)

    print(f"Checking {len(ports)} TCP port(s) on {host} ...")
    started = time.time()
    open_ports = [p for p in ports if is_open(host, p)]
    took = time.time() - started

    if not open_ports:
        print("No open ports found in that range.")
    for p in open_ports:
        print(f"  {p:>5}/tcp  open   {COMMON_SERVICES.get(p, '')}")
    print(f"Done in {took:.1f}s. Tip: on Linux, 'ss -tlnp' shows which program owns each port.")


if __name__ == "__main__":
    main()
