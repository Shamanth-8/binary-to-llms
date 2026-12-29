# Lesson M12: Choosing a language: why Python here, Java there

**Time to read:** about 35 minutes · **This is the "tech stacks and niches" lesson**

## What you'll learn

- The handful of questions that decide which language fits a job
- An honest profile of each major language: what it's good at, what it costs, and who uses it
- Why "the best language" is the wrong question
- A quick decision guide

---

## 1. The real reasons a language gets chosen

People argue about languages like football teams. In practice the choice comes down to a few trade-offs you've already learned:

1. **Where must the code run?** Browser → JavaScript. iPhone → Swift. Android → Kotlin. Tiny chip → C. GPU kernel → CUDA C++. Sometimes the platform decides for you.
2. **How fast must it run vs how fast must we build it?** Compiled languages (C++, Rust, Go) run fast. Dynamic languages (Python, Ruby, JavaScript) let you build fast.
3. **How big is the team and codebase, and how long will it live?** Static typing (Java, C#, TypeScript, Go) pays off when hundreds of people maintain code for years.
4. **How much control over memory and hardware do we need?** Operating systems and game engines need it; a web form doesn't.
5. **What libraries already exist?** This is often the biggest factor. Python won data science largely because NumPy, pandas, scikit-learn and PyTorch exist.
6. **Who can we hire, and what does the company already use?** A bank with 20 years of Java will write new services in Java.

Keep these six in mind. Every profile below is really an answer to them.

## 2. Language profiles

### C (1972)

- **Strengths:** as close to the hardware as you can get while staying portable. Tiny, fast, predictable. Every other language can call C code.
- **Costs:** manual memory, easy to write bugs and security holes, few built-in conveniences.
- **Used for:** operating system kernels (Linux), embedded devices and microcontrollers, drivers, the Python interpreter itself, databases (SQLite).
- **Why here:** when you need every byte and cycle, or there's no OS at all.

### C++ (1985)

- **Strengths:** C's speed plus objects, templates and a big standard library. "Zero-cost abstractions": high-level code that compiles to fast machine code.
- **Costs:** very large and complex language; still manual memory (modern C++ has smart pointers that help); long compile times.
- **Used for:** game engines (Unreal), browsers, high-frequency trading, CAD and video software, robotics, and the engines inside PyTorch, TensorFlow and llama.cpp.
- **Why here:** performance-critical systems that are also big and complex.

### Java (1995)

- **Strengths:** portable (JVM), statically typed, garbage collected, very stable, fast once the JIT warms up, enormous enterprise ecosystem (Spring), easy to hire for.
- **Costs:** verbose; slower to start up; less pleasant for quick experiments.
- **Used for:** bank and insurance backends, large e-commerce systems, Android (historically), big data tools (Kafka, Hadoop, Elasticsearch), many Indian IT services projects.
- **Why here:** large teams building long-lived, reliable business systems.

### Kotlin (2011, 1.0 in 2016)

- **Strengths:** modern, concise JVM language; works with all Java libraries; safer handling of "null" values.
- **Used for:** Android apps (Google's preferred language since 2019), and increasingly backend services.
- **Why here:** you want the JVM's ecosystem without Java's boilerplate.

### C# (2000/2002)

- **Strengths:** similar to Java with many modern features; excellent tooling (Visual Studio); runs on .NET on Windows, Linux and Mac.
- **Used for:** enterprise apps in Microsoft-heavy companies, Windows desktop apps, and games with the **Unity** engine.
- **Why here:** Microsoft ecosystem or Unity games.

### Python (1991)

- **Strengths:** reads almost like English; huge standard library; easiest mainstream language to learn; fastest to prototype; unmatched libraries for data and AI (NumPy, pandas, scikit-learn, PyTorch, TensorFlow, Hugging Face); great "glue" for connecting systems.
- **Costs:** the standard interpreter is slow for pure-Python loops (often 10–100× slower than C for raw computation); dynamic typing can let bugs slip into big codebases; historically the GIL limited multi-threaded parallelism; not suitable for browsers or phone apps.
- **Used for:** data science and analytics, machine learning and LLM apps, automation and scripting, backend APIs (Django, Flask, FastAPI), scientific computing, teaching.
- **Why here:** in ML, the slow parts run in C/C++/CUDA inside the libraries, so Python's slowness rarely matters, and its readability lets researchers try ideas quickly. Researchers adopted it, wrote libraries in it, and the ecosystem snowballed.

### R (1993)

- **Strengths:** built by statisticians for statistics; superb plotting (ggplot2) and statistical packages.
- **Used for:** academic research, biostatistics, some analytics teams.
- **Why here:** heavy statistics work; Python has overtaken it for general data science and ML in industry.

### JavaScript (1995) and TypeScript (2012)

- **Strengths:** runs in every browser, no install needed; with Node.js (2009) it also runs servers; huge package ecosystem (npm); one language for frontend and backend. TypeScript adds static types and is now the norm for serious JavaScript projects.
- **Costs:** quirky early design (`"5" + 3 === "53"`); ecosystem moves fast and has many dependencies.
- **Used for:** every interactive website, web apps (React, Next.js), backend APIs (Node, Express), cross-platform mobile (React Native) and desktop apps (Electron: VS Code, Slack, Discord).
- **Why here:** anything touching the browser; full-stack teams who want one language.

### PHP (1995)

- **Strengths:** made for web pages; easy cheap hosting; WordPress and Laravel.
- **Used for:** WordPress powers a large share of all websites; Facebook started in PHP.
- **Why here:** content sites and quick, cheaply hosted web apps.

### Ruby (1995)

- **Strengths:** elegant, programmer-friendly. **Ruby on Rails** (2004) made building web apps very fast.
- **Used for:** startups and web apps (GitHub and Shopify were built with Rails).
- **Why here:** small teams shipping web products quickly.

### Go (2009)

- **Strengths:** designed at Google to be simple, compile fast, and make concurrency easy (lightweight "goroutines"). Produces a single fast binary. Garbage collected.
- **Costs:** deliberately minimal language; fewer data science libraries.
- **Used for:** cloud infrastructure (Docker and Kubernetes are written in Go), network services, command-line tools, backend microservices.
- **Why here:** servers handling many connections at once, cloud tooling.

### Rust (1.0 in 2015)

- **Strengths:** C/C++-level speed with memory safety checked by the compiler (ownership), no garbage collector. Excellent tooling (Cargo).
- **Costs:** steep learning curve; slower to write at first.
- **Used for:** browsers (parts of Firefox), parts of the Windows and Linux kernels, cloud infrastructure, fast Python tools (Polars, the `uv` and `ruff` tools, Hugging Face tokenizers).
- **Why here:** you need C++ speed but can't afford memory bugs.

### Swift (2014)

- **Strengths:** Apple's modern, safe, fast language.
- **Used for:** iPhone, iPad, Mac and Apple Watch apps.
- **Why here:** Apple platforms.

### SQL (1970s)

- Not a general-purpose language but the universal language of data. Almost every software and data role uses it. (Lesson 11.)

### Others you'll hear about

- **Scala**: functional + OOP on the JVM; Apache Spark.
- **MATLAB**: engineering and signal processing in academia.
- **Julia** (2012): fast scientific computing, aimed at replacing MATLAB/Python for numerics.
- **Bash / shell**: automating servers and dev tasks.
- **CUDA C++**: programming NVIDIA GPUs directly; the low level of AI.
- **Mojo** (2023): Python-like syntax aimed at much higher speed for AI work; still young.

## 3. Side by side

| Language | Runs as | Typing | Memory | Speed | Learning curve | Home turf |
|---|---|---|---|---|---|---|
| C | Native | Static | Manual | ★★★★★ | Hard | Kernels, embedded |
| C++ | Native | Static | Manual (+ smart pointers) | ★★★★★ | Very hard | Games, trading, AI engines |
| Rust | Native | Static | Ownership | ★★★★★ | Hard | Safe systems, infra |
| Go | Native | Static | GC | ★★★★ | Easy | Cloud, servers |
| Java | JVM + JIT | Static | GC | ★★★★ | Medium | Enterprise, Android |
| C# | .NET + JIT | Static | GC | ★★★★ | Medium | Microsoft stack, Unity |
| JavaScript / TS | Engine + JIT | Dynamic / Static | GC | ★★★ | Easy–medium | Web, full-stack |
| Python | Interpreter | Dynamic (+ hints) | GC | ★★ (★★★★★ via C libs) | Easiest | Data, AI, scripting |
| R | Interpreter | Dynamic | GC | ★★ | Medium | Statistics |
| SQL | Database engine | Declarative | n/a | Depends on DB | Easy to start | Data everywhere |

Stars are rough comparisons for typical code, not benchmarks.

## 4. A worked example: one product, many languages

Picture a food delivery app like Swiggy or Zomato. A real company might use:

- **Kotlin** for the Android app and **Swift** for the iPhone app (or **React Native**/Flutter to share code).
- **TypeScript + React** for the website and restaurant dashboard.
- **Java or Go** for the core order and payment services that must be fast and reliable at huge scale.
- **PostgreSQL/MySQL** for orders, **Redis** for caching, **Kafka** to stream events.
- **Python** for the data team: delivery time prediction, recommendations, demand forecasting, dashboards.
- **SQL** everywhere for analysis.
- **Go and Bash** inside the cloud tooling (Docker, Kubernetes, Terraform).

No single "best" language; each part uses the tool that fits.

## 5. Quick decision guide

| If you want to… | Start with |
|---|---|
| Analyse data, do ML or build LLM apps | **Python** + **SQL** |
| Build websites and web apps | **JavaScript/TypeScript** (+ a backend in Python, Node or Go) |
| Get a job at a large bank or IT services firm | **Java** (with Spring) |
| Build Android / iOS apps | **Kotlin** / **Swift** |
| Write fast systems or infrastructure | **Go** (simpler) or **Rust** (safer, harder) |
| Make games | **C#** (Unity) or **C++** (Unreal) |
| Work on embedded devices or OS internals | **C** |
| Write GPU-level AI performance code | **C++ / CUDA** |

### For a fresher aiming at data science, ML or AI engineering

Python + SQL are the core. Add enough JavaScript/TypeScript (or a Python web framework like FastAPI with a simple frontend) to put your models in front of users. Learning one statically typed language (Java, Go or TypeScript) is a useful second step for backend roles.

---

## Key terms

- **Ecosystem**: the libraries, tools and community around a language
- **Trade-off**: gaining one thing (speed, safety) by giving up another (simplicity, build time)
- **Glue language**: a language good at connecting other systems and libraries (Python, Bash)

## Check yourself

1. Give two reasons Python dominates machine learning even though it's slow.
2. Why do Docker and Kubernetes use Go rather than Python?
3. A startup needs a website, an API and a recommendation model with three engineers. Which languages would you pick and why?
4. What does Rust offer that C++ doesn't?

**Previous:** [Lesson 11](11-data-databases-and-sql.md) · **Next:** [Lesson 13: How modern software is built and run](13-how-modern-software-is-built.md)
