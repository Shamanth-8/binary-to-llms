#!/usr/bin/env bash
# server-check.sh: a quick health report for a Linux machine or container.
# Run: bash server-check.sh        (reads only; changes nothing)
set -euo pipefail          # stop on errors, unset variables and failed pipes

echo "== Who and where =="
echo "User: $(whoami)   Host: $(hostname)   Directory: $(pwd)"
uname -sr                  # kernel name and version

echo; echo "== Uptime and load =="
uptime

echo; echo "== Disk space (human readable) =="
df -h / | tail -n 1

echo; echo "== Memory =="
free -h 2>/dev/null || echo "free not available (macOS? try: vm_stat)"

echo; echo "== Top 5 processes by memory =="
ps aux --sort=-%mem 2>/dev/null | head -n 6 || ps aux | head -n 6

echo; echo "== Listening ports =="
ss -tuln 2>/dev/null | head -n 10 || echo "ss not available (try: netstat -tuln)"

echo; echo "== Is the web app answering? =="
if curl -fsS --max-time 2 http://localhost:8000/health; then
  echo "  <- app is healthy"
else
  echo "app not reachable on port 8000 (start it with: docker compose up)"
fi
