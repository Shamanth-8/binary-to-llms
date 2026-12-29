# Track T9: DevOps and cloud

**For:** anyone who wants to be the person who gets code running reliably for real users, or an ML engineer who wants to deploy their own models · **Before this:** [Lesson 8: Operating systems](../main-path/08-operating-systems.md), [Lesson 13: How modern software is built](../main-path/13-how-modern-software-is-built.md), [Lesson 22: Coding agents](../main-path/22-coding-agents-and-vibe-coding.md); [Lesson 5: C](../main-path/05-c-from-scratch.md) helps you understand what a compiled binary is · **Time:** 8 to 10 weeks for the roadmap, one weekend for the build-alongs

## What you'll be able to build

- A Linux health-check script using the commands every DevOps engineer types daily
- A small Python web app packed into a Docker image that runs the same everywhere
- A GitHub Actions pipeline that tests your code and builds the image on every push
- A docker-compose setup that runs the app and a PostgreSQL database together, with data that survives restarts

All code is in [code/tracks/T09-devops/](../../../code/tracks/T09-devops/README.md).

---

## 1. How this field got here

DevOps answers one question: **how do we get code from a developer's laptop to users quickly, safely, and keep it running?**

**The sysadmin era (1970s to 2000s).** Companies bought physical servers and put them in a server room. **System administrators** installed the operating system by hand, configured each machine, wrote shell scripts, and got woken up at night when something broke. Developers wrote code and "threw it over the wall" to operations. Releases happened every few months and were scary, because nobody could be sure the server matched the developer's machine.

| Year | Milestone | Why it matters |
|---|---|---|
| 1969 to 1991 | **Unix**, then **Linux** | Servers become cheap, scriptable, text-configured machines ([Lesson 8](../main-path/08-operating-systems.md)) |
| Late 1990s | **LAMP** stack, VMware's PC virtualization (1999) | Websites everywhere. **Virtual machines** let one physical server act as several |
| 2005 | **Puppet**; Chef (2009) and Ansible (2012) follow | **Configuration management**: describe how a server should be set up in code, not by hand |
| 2006 | **AWS** launches S3 and EC2 | Rent servers by the hour with an API call. The cloud begins ([Lesson 13](../main-path/13-how-modern-software-is-built.md)) |
| 2009 | Flickr's "10+ deploys per day" talk; the first **DevOpsDays** in Ghent, Belgium | The **DevOps movement**: developers and operations share responsibility and automate everything |
| 2011 | **Jenkins** (renamed from Hudson) | Continuous integration servers become standard |
| 2013 | **Docker** | Containers become easy: package an app with everything it needs |
| 2014 | **Kubernetes** (Google); **Terraform** (HashiCorp); AWS Lambda | Run containers across many machines; **infrastructure as code** for whole clouds; serverless functions |
| 2016 | Google's **Site Reliability Engineering** book | SRE spreads: run operations like a software engineering problem, with error budgets and on-call rules |
| 2019 | **GitHub Actions** CI/CD | Pipelines live next to your code, free for public repos |

The big idea behind all of it: **treat servers like code.** If a server is described in a file (a Dockerfile, a Terraform file, a pipeline YAML), you can review it, version it in Git, and rebuild it exactly. Engineers call this moving from "pets" (hand-cared-for servers with names) to "cattle" (identical, replaceable machines).

## 2. How AI changed it

**What AI tools do well now**

- **Writing config.** Dockerfiles, GitHub Actions YAML, Kubernetes manifests and Terraform files are repetitive and well documented, which is exactly what LLMs are good at. A coding agent ([Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md)) can write a working first draft in seconds.
- **Reading logs and errors.** Paste a failing pipeline log or a crash trace and ask "what went wrong?". Models are fast at spotting the one important line in 500 lines of noise.
- **AIOps.** The name for using ML on operations data: spotting unusual spikes in metrics, grouping thousands of alerts into one incident, and suggesting a likely cause. Monitoring tools now ship with built-in AI assistants that summarise incidents.
- **Agents in the pipeline.** Agents review pull requests, suggest fixes for failing CI runs, and open pull requests to update dependencies.
- **Running AI itself.** Serving LLMs and ML models is now a big part of the job: GPUs, model servers, autoscaling and cost control. This overlaps with **MLOps** ([Lesson 13](../main-path/13-how-modern-software-is-built.md)).

**What still needs a human**

- **Permission to change production.** An agent with cloud admin keys can delete a database in one command. Give tools the **least privilege** they need, read `terraform plan` before `apply`, and keep a human approval step before production deploys.
- **Security.** Generated config often runs containers as root, opens ports to the whole internet, or hard-codes passwords. You must catch it.
- **Cost.** A wrong instance size or a forgotten GPU machine can burn a month's budget in days. Someone has to own the bill.
- **Incidents.** At 2 a.m. during an outage, deciding what to roll back, who to tell and what to try next is judgement, not autocomplete.

## 3. The stack today

| Layer | What to learn | Popular alternatives |
|---|---|---|
| Operating system | **Linux** (Ubuntu), bash, SSH, permissions, systemd | RHEL/Rocky, Debian |
| Version control | **Git** and GitHub | GitLab, Bitbucket |
| Containers | **Docker**, docker compose | Podman |
| CI/CD | **GitHub Actions** | GitLab CI, Jenkins, Azure DevOps |
| Cloud | **AWS** (EC2, S3, IAM, RDS, VPC) | Azure, Google Cloud |
| Infrastructure as code | **Terraform** | OpenTofu (an open-source fork), Pulumi, AWS CloudFormation |
| Configuration | **Ansible** | Puppet, Chef |
| Orchestration | **Kubernetes** | Amazon ECS, managed services like EKS, AKS, GKE |
| Monitoring | **Prometheus** and **Grafana** | Datadog, New Relic, CloudWatch |
| Web server / proxy | **Nginx** | Caddy, Traefik |

**Recommendation:** learn in this order: **Linux and bash → Git → Docker → GitHub Actions → AWS → Terraform → Kubernetes.** Pick AWS as your first cloud: it is the one you will see most often in job posts, and the ideas carry over to Azure and Google Cloud. Do not start with Kubernetes. It only makes sense once containers and the cloud feel easy.

## 4. Roadmap

| Stage | Weeks | Learn | Prove it with |
|---|---|---|---|
| 1. Linux | 1 to 2 | Files, permissions (`chmod`, `chown`), processes, `systemctl`, SSH keys, bash scripts, pipes and `grep` | `server-check.sh` (below), a cheap cloud VM you set up with only SSH |
| 2. Containers | 3 | Images, layers, volumes, networks, compose, small and safe images | Containerise one of your own projects |
| 3. CI/CD | 4 | Workflows, jobs, secrets, caching, deploying on merge | Tests and image build on every push (below) |
| 4. Cloud | 5 to 6 | IAM users and roles, EC2, S3, RDS, VPC basics, security groups, budgets and billing alerts | Deploy the compose app on an EC2 VM behind Nginx |
| 5. Infrastructure as code | 7 | Terraform providers, resources, state, `plan` and `apply`, modules | Create that VM, security group and bucket with Terraform, then destroy and recreate it |
| 6. Kubernetes and monitoring | 8 to 10 | Pods, deployments, services, ingress, Helm; Prometheus metrics, Grafana dashboards, alerts | Run the app on a local cluster (kind or minikube) with a dashboard |

**Set a billing alert on day one** of any cloud account. Free tiers have limits, and a forgotten resource keeps charging.

---

## 5. Build along: Linux and bash basics

Every server, container and CI runner you touch runs Linux. These commands cover most daily work:

| Task | Command |
|---|---|
| Where am I, what's here | `pwd`, `ls -la` |
| Read a file / follow a log as it grows | `cat file`, `less file`, `tail -f app.log` |
| Search inside files | `grep -rn "ERROR" logs/` |
| Disk and memory | `df -h`, `du -sh *`, `free -h` |
| Processes | `ps aux`, `top` (or `htop`), `kill PID` |
| Network | `ss -tuln` (listening ports), `curl -I https://example.com` |
| Permissions | `chmod +x script.sh`, `chown user:group file` |
| Services | `sudo systemctl status nginx`, `journalctl -u nginx -n 50` |
| Remote login | `ssh -i key.pem ubuntu@SERVER_IP` |

Now put several together in a script. This one only reads; it changes nothing.

```bash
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
```

Run it with `bash server-check.sh`. `set -euo pipefail` is a good habit at the top of every script: it stops at the first error instead of carrying on with bad data. The `|| echo ...` parts give a friendly message when a command is missing, so the script also works inside a slim container.

**Try next:** add a warning when the disk is more than 80% full (`df --output=pcent /`), and run the script every hour with `cron`.

## 6. Build along: put a Python app in a container

**The app.** A tiny Flask app with two routes. It counts visits in memory, or in PostgreSQL when a `DATABASE_URL` environment variable is set. Reading settings from environment variables, not hard-coding them, is how the same image runs on your laptop and in production.

```python
"""A tiny web app to practise DevOps on: Docker, CI and docker-compose.

Without DATABASE_URL it counts visits in memory.
With DATABASE_URL (set by docker-compose) it counts them in PostgreSQL.
"""
import os

from flask import Flask, jsonify

app = Flask(__name__)
DATABASE_URL = os.environ.get("DATABASE_URL")
memory_count = 0


def count_visit():
    """Add one visit and return the new total."""
    global memory_count
    if not DATABASE_URL:
        memory_count += 1
        return memory_count
    import psycopg                                  # only needed when a database is used
    with psycopg.connect(DATABASE_URL) as conn:     # commits when the block ends
        conn.execute("CREATE TABLE IF NOT EXISTS visits (id SERIAL PRIMARY KEY, at TIMESTAMP DEFAULT now())")
        conn.execute("INSERT INTO visits DEFAULT VALUES")
        return conn.execute("SELECT count(*) FROM visits").fetchone()[0]


@app.get("/")
def home():
    return jsonify(message="Hello from a container!", visits=count_visit())


@app.get("/health")
def health():
    """Load balancers, Docker and Kubernetes call this to check the app is alive."""
    return jsonify(status="ok")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))
```

**The tests** (`test_app.py`), run with `pytest`:

```python
from app import app


def test_health():
    client = app.test_client()
    response = client.get("/health")
    assert response.status_code == 200
    assert response.get_json() == {"status": "ok"}


def test_home_counts_visits():
    client = app.test_client()
    first = client.get("/").get_json()["visits"]
    second = client.get("/").get_json()["visits"]
    assert second == first + 1
```

**Dependencies.** Two files, so the production image doesn't carry test tools:

```text
# requirements.txt
flask==3.1.*
gunicorn==23.*
psycopg[binary]==3.2.*

# requirements-dev.txt
-r requirements.txt
pytest==8.*
```

**The Dockerfile.** A recipe that Docker follows from top to bottom. Each line makes a cached **layer**.

```dockerfile
# 1. Start from a small official Python image
FROM python:3.12-slim

# 2. Don't write .pyc files; print logs straight away
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1

WORKDIR /app

# 3. Install dependencies first, so Docker can reuse this layer when only code changes
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 4. Copy the code and run as a normal user, not root
COPY . .
RUN useradd --create-home appuser
USER appuser

EXPOSE 8000
# 5. gunicorn is a production web server; Flask's built-in one is for development only
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "2", "app:app"]
```

A `.dockerignore` file keeps junk out of the image: `.venv/`, `__pycache__/`, `.pytest_cache/`, `.git/` and `.env` (never bake secrets into an image).

```bash
docker build -t devops-demo .
docker run --rm -p 8000:8000 devops-demo
curl http://localhost:8000/health        # {"status":"ok"}
```

**Why this order?** Copying `requirements.txt` and installing before copying the code means that when you change only `app.py`, Docker reuses the slow install layer, and rebuilds take seconds. Running as `appuser` instead of root limits the damage if someone breaks into the app.

## 7. Build along: CI with GitHub Actions, and app + database with compose

**CI.** Save this as `.github/workflows/ci.yml` in your repository. On every push to `main` and every pull request, GitHub starts a fresh Linux machine, installs your dependencies, runs the tests, and builds the image only if the tests passed.

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - name: Install dependencies
        run: pip install -r requirements-dev.txt
      - name: Run tests
        run: pytest -v

  docker-build:
    needs: test                 # only build the image if the tests passed
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build the Docker image
        run: docker build -t devops-demo:${{ github.sha }} .
```

Push the repo, open the **Actions** tab, and watch it run. Break a test on purpose to see a red cross on your pull request; that is CI doing its job. Next, add branch protection in the repo settings so nothing merges into `main` until CI is green.

**Compose.** Real apps need more than one container. `docker-compose.yml` describes them together:

```yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: devpassword      # fine for local practice; use secrets in real deployments
      POSTGRES_DB: appdb
    volumes:
      - dbdata:/var/lib/postgresql/data   # keeps data when the container is recreated
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d appdb"]
      interval: 3s
      retries: 10

  web:
    build: .
    ports:
      - "8000:8000"                        # your laptop's port 8000 -> container's port 8000
    environment:
      DATABASE_URL: postgresql://app:devpassword@db:5432/appdb   # "db" is the service name above
    depends_on:
      db:
        condition: service_healthy         # wait until Postgres is ready

volumes:
  dbdata:
```

```bash
docker compose up --build -d      # start both in the background
curl http://localhost:8000/       # visits: 1, then 2, 3... stored in Postgres
docker compose logs web           # read the app's logs
docker compose down               # stop; data stays in the dbdata volume
docker compose up -d && curl http://localhost:8000/   # the count carries on
docker compose down -v            # stop and delete the data
```

**Three ideas to notice:**

1. **Service names are hostnames.** Inside the compose network, the app reaches the database at `db:5432`, not `localhost`.
2. **Volumes keep data.** Containers are throwaway; the `dbdata` volume is not.
3. **Health checks prevent race conditions.** `depends_on` with `service_healthy` waits until Postgres accepts connections, so the app doesn't crash on startup.

**Try next:** move the password into a `.env` file listed in `.gitignore`, add Nginx as a third service in front of the app, or deploy the whole thing to an AWS EC2 VM.

---

## 8. Working with AI tools in this field

- **Generate, then review like a security reviewer.** Ask "write a Dockerfile for this FastAPI app", then check: does it run as root? Is the base image pinned? Are secrets copied in? Are ports open wider than needed?
- **Paste the real error.** "My GitHub Actions job fails with this log: ..." gets a far better answer than "CI is broken".
- **Never give an agent production keys.** Let agents work on a branch or a test environment. Production changes go through a pull request, CI, and a human approval.
- **Always `plan` before `apply`.** Ask an agent to write Terraform, run `terraform plan` yourself, and read every line that says "destroy" before anything runs.
- **Keep secrets out of prompts.** Strip keys, passwords and internal hostnames from logs before you paste them anywhere ([Lesson 22](../main-path/22-coding-agents-and-vibe-coding.md)).
- **Ask "why" questions.** "Why does this Dockerfile copy requirements.txt before the code?" builds understanding you will need in interviews.

## 9. Jobs and next steps

**Role names freshers apply for in India:**

- DevOps Engineer (fresher or trainee)
- Cloud Engineer, Cloud Support Associate / Engineer
- Site Reliability Engineer (junior)
- Linux System Administrator
- Build and Release Engineer
- Platform Engineer (usually after some experience)
- MLOps Engineer (a strong fit for an AI/ML graduate who can deploy models)

Many service companies and cloud partners hire freshers into cloud and DevOps teams and train them. Entry certifications such as AWS Certified Cloud Practitioner, then AWS Solutions Architect Associate, help get past resume filters; projects matter more in interviews.

**Portfolio ideas:**

1. **This track's project, deployed:** the compose app on a cloud VM behind Nginx with HTTPS, created by Terraform, deployed by GitHub Actions. Put an architecture diagram in the README.
2. **Deploy one of your ML projects:** a model behind a FastAPI endpoint in Docker, with a `/health` route, CI, and a short note on latency and cost.
3. **A monitoring dashboard:** Prometheus and Grafana watching your app, with one alert that fires when the error rate goes up.
4. **A Kubernetes version** on a local kind cluster, with a Helm chart.

Write down what broke and how you fixed it. "The container couldn't reach Postgres because I used localhost" is a great interview story.

---

## Key terms

- **DevOps**: developers and operations sharing responsibility, with heavy automation
- **SRE**: site reliability engineering, running operations as a software problem
- **CI / CD**: automatically test every change / automatically release what passes
- **Container / image**: a running isolated app / the packaged recipe it starts from
- **Volume**: storage that outlives a container
- **Infrastructure as code**: servers and networks described in files (Terraform)
- **Orchestration**: running and healing many containers across machines (Kubernetes)
- **Least privilege**: give each person or tool only the access it needs
- **AIOps**: using ML on logs, metrics and alerts to find problems faster

## Check yourself

1. Why does the Dockerfile copy `requirements.txt` and install it before copying the rest of the code?
2. In the compose file, why does the app connect to `db:5432` instead of `localhost:5432`?
3. What does the `needs: test` line in the CI workflow do?
4. Name one thing you would never let an AI agent do on its own in a production cloud account, and why.

**Back to:** [README](../../reference/contents.md)
