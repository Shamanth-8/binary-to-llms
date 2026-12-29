# Lesson M13: How modern software is built and run

**Era:** 2000s to 2022 · **Time to read:** about 30 minutes

## What you'll learn

- Common "stacks" (LAMP, MERN and friends) and what the letters mean
- Version control with Git and GitHub
- Open source and package managers
- Cloud computing, containers and Kubernetes
- DevOps, CI/CD, testing, and monoliths vs microservices
- Mobile apps and the app economy

---

## 1. What a "stack" is

A **stack** is the set of technologies that together make an app work, from database to screen. Famous named stacks:

| Stack | Parts | Typical use |
|---|---|---|
| **LAMP** (late 1990s) | Linux, Apache (web server), MySQL, PHP | Classic websites, WordPress |
| **MEAN / MERN** (2010s) | MongoDB, Express, Angular or React, Node.js | JavaScript everywhere |
| **Django / Flask / FastAPI + PostgreSQL** | Python backend, SQL database, any frontend | Data-heavy apps, ML-backed products |
| **Spring Boot + PostgreSQL/Oracle** | Java backend | Enterprise systems |
| **JAMstack / Next.js + serverless** | JavaScript, APIs, pre-built pages on a CDN | Fast modern websites |

You don't need to memorise these. The pattern is always the same: **frontend** (what users see) → **backend/API** (logic) → **database** (memory), running on **servers** somewhere.

## 2. Version control: Git and GitHub

When several people edit the same code, you need a history of every change and a way to merge work safely.

- **Git** (2005) was written by Linus Torvalds to manage the Linux kernel. Every developer has a full copy of the history.
- Core ideas: a **commit** is a saved snapshot with a message; a **branch** is a separate line of work; a **merge** combines branches; a **pull request (PR)** asks teammates to review and merge your branch.
- **GitHub** (2008) hosts Git repositories online and added pull requests, issues and social features. Microsoft bought it in 2018. GitLab and Bitbucket are alternatives.

```bash
git clone https://github.com/someone/project.git
git checkout -b fix-login
# ...edit files...
git add .
git commit -m "Fix login redirect"
git push origin fix-login    # then open a pull request
```

For a fresher, a clean GitHub profile with real projects often matters as much as a CV.

## 3. Open source and package managers

**Open source** software has public source code anyone can read, use and improve, under a licence (MIT, Apache 2.0, GPL…). Linux, Python, PostgreSQL, React, PyTorch, Kubernetes and countless libraries are open source. Most modern apps are mostly open-source code glued together with a smaller amount of custom code.

**Package managers** download libraries for you:

| Language | Package manager / registry |
|---|---|
| Python | pip + PyPI (and newer tools like uv, conda) |
| JavaScript | npm (also yarn, pnpm) |
| Java | Maven, Gradle |
| Rust | Cargo |
| Go | Go modules |

```bash
pip install pandas scikit-learn
npm install react
```

A word of caution: installing a package runs someone else's code. Check names carefully; fake look-alike packages are a known attack.

## 4. Cloud computing

Before the cloud, a company bought physical servers, put them in a room, and guessed how many they'd need. The **cloud** lets you rent computing over the internet and pay for what you use.

- **Amazon Web Services (AWS)** launched S3 (storage) and EC2 (virtual servers) in **2006**. Microsoft **Azure** (2010) and **Google Cloud** followed.
- Service levels:
  - **IaaS** (Infrastructure as a Service): rent virtual machines. You manage the OS.
  - **PaaS** (Platform as a Service): push your code; the platform runs it (Heroku, Google App Engine, Render).
  - **SaaS** (Software as a Service): just use the finished app in a browser (Gmail, Salesforce, Notion).
  - **Serverless / Functions**: upload a small function that runs only when called (AWS Lambda, 2014). You never think about servers.
- **CDNs** (content delivery networks) copy your files to servers worldwide so pages load fast everywhere.
- Free/cheap hosting for small projects: Vercel and Netlify (frontends), Render, Railway, Fly.io, cloud free tiers.

For AI, the cloud matters enormously: training big models requires thousands of GPUs that only a few companies and clouds own.

## 5. Containers and Kubernetes

The classic developer complaint: "It works on my machine!" A different Python version or missing library on the server breaks everything.

- A **container** packages an app with everything it needs (libraries, settings, runtime) into one portable unit that runs the same everywhere. Containers share the host's OS kernel, so they're much lighter than full virtual machines.
- **Docker** (2013) made containers easy:

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

- **Kubernetes** (open-sourced by Google, 2014) runs and manages many containers across many machines: restarts crashed ones, adds copies when traffic spikes, rolls out new versions gradually. It's the standard way large companies run services, including many ML model servers.

## 6. Monolith vs microservices

- **Monolith**: one big application containing everything. Simple to start, deploy and debug. Most products should start here.
- **Microservices**: split into many small services (orders, payments, users) talking over APIs. Teams can work and deploy independently and scale parts separately, but you pay in complexity: network failures, monitoring, data spread across services.

Netflix and Amazon popularised microservices in the 2010s. Many teams later learned that microservices are a tool for big organisations, not a default.

## 7. DevOps, CI/CD and testing

- **DevOps**: developers and operations working together so software is shipped and run smoothly, with lots of automation.
- **CI (Continuous Integration)**: every time someone pushes code, automated tests run (GitHub Actions, GitLab CI, Jenkins).
- **CD (Continuous Delivery/Deployment)**: code that passes tests is automatically released.
- **Testing levels**: **unit tests** (one function), **integration tests** (pieces together), **end-to-end tests** (like a real user clicking through).

```python
def add(a, b):
    return a + b

def test_add():          # run with: pytest
    assert add(2, 3) == 5
```

- **Monitoring and logging**: dashboards and alerts that tell you when something breaks in production.
- **Infrastructure as Code**: describe servers in files (Terraform, 2014) so environments can be rebuilt exactly.
- **MLOps**: the same ideas applied to ML: versioning data and models, retraining pipelines, monitoring model accuracy over time (MLflow, Weights & Biases, Kubeflow).

## 8. Mobile and the app economy

- **2007**: Apple's iPhone; **2008**: the App Store and the first Android phone.
- **Native** apps: Swift for iOS, Kotlin (or Java) for Android. Best performance and access to phone features.
- **Cross-platform**: one codebase for both, e.g. **React Native** (2015, JavaScript) or **Flutter** (Google, 1.0 in 2018, Dart language).
- Phones changed software design: "mobile first", push notifications, location, cameras, and a constant need for backend APIs.

## 9. Where we are by 2022

By 2022, a typical tech company:

- Writes code in a few languages, stored in **Git** on **GitHub**.
- Uses **open-source** libraries via package managers.
- Runs services in **containers** on a **cloud** provider, often with **Kubernetes**.
- Ships many times a day through **CI/CD**.
- Collects huge amounts of **data** into warehouses and uses **ML** models for recommendations, fraud detection, search and ads.

That last point is where the second half of this guide begins: how machines learned to learn.

---

## Key terms

- **Stack**: the set of technologies behind an app
- **Git / commit / branch / pull request / GitHub**
- **Open source / package manager**
- **Cloud / IaaS / PaaS / SaaS / serverless**
- **Container / Docker / Kubernetes**
- **Monolith vs microservices**
- **CI/CD / DevOps / MLOps**

## Check yourself

1. What problem does Docker solve?
2. What's the difference between IaaS and SaaS? Give an example of each.
3. Why do experts often advise starting with a monolith?
4. What happens in CI when you push a commit?

**Previous:** [Lesson 12](12-choosing-a-language.md) · **Next:** [Lesson 14: Teaching machines to learn: classic AI and machine learning](14-classic-ai-and-machine-learning.md)
