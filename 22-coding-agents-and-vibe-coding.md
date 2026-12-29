# Lesson M22: Coding agents and vibe coding

**Era:** 2021 to today · **Time to read:** about 30 minutes

## What you'll learn

- How AI coding went from autocomplete to agents that change whole codebases
- What "vibe coding" means and where the term came from
- The main coding agents and how they differ
- What the 2026 numbers say about how fast this is spreading
- What this means for a fresher, and how to vibe code responsibly
- A sample day-to-day workflow you can copy

---

## 1. Three waves of AI coding

| Wave | When | What it does | Examples |
|---|---|---|---|
| **1. Autocomplete** | 2021 onward | Suggests the next line or function as you type | GitHub Copilot |
| **2. Chat in the editor** | 2023 onward | You ask questions about your code and get edits in a side panel | Cursor, Copilot Chat |
| **3. Agents** | 2025 onward | You describe a task; the agent reads files, runs commands and tests, edits many files, and reports back | Claude Code, OpenAI Codex, Cursor agents, Google Antigravity |

Each wave hands more of the work to the model and asks you to do more **reviewing** and less **typing**.

## 2. Wave 1: Codex and GitHub Copilot

- In **2021**, OpenAI trained **Codex**, a GPT model fine-tuned on public code. It could turn a comment like `# return the median of a list` into working Python surprisingly often. Its paper also introduced **HumanEval**, a benchmark of small programming problems checked by unit tests.
- **GitHub Copilot**, built with OpenAI and powered by Codex, launched as a **technical preview in 2021** and became **generally available in June 2022**. It lived inside the editor (VS Code and others) and suggested code in grey "ghost text" you could accept with Tab.

For the first time, millions of developers had an AI pair programmer. It was great at boilerplate and patterns, and it could also confidently suggest code that looked right but was wrong.

## 3. Wave 2: chat inside the IDE

After ChatGPT (Lesson 17), people started pasting code into chat windows. Editors soon built chat in directly.

**Cursor**, a code editor built on top of VS Code, became the best-known example. You can select code and ask "why does this crash?", ask for a refactor across files, or let it propose a change that you accept or reject piece by piece. Copilot and other editors added similar chat features.

The big change: the model could see **more of your project** (several files, error messages, docs), not just the line you were typing.

## 4. "Vibe coding" (February 2025)

In **February 2025**, AI researcher **Andrej Karpathy** (a founding member of OpenAI and former head of AI for Tesla's Autopilot) posted about a new way he was programming: describe what you want, accept the AI's changes without reading them closely, paste error messages back in, and keep going until it works. He called it **"vibe coding"**, where you "forget that the code even exists."

The term spread fast because it named something many people were already doing. It is now used in two ways:

- **Loosely:** any coding where AI writes most of the code.
- **Strictly:** building without really reading or understanding the code.

The strict version is fine for a weekend toy or a quick prototype. It is risky for anything with real users, real money, or real data, because nobody understands what was built.

## 5. Wave 3: coding agents

A **coding agent** is the agent loop from Lesson 20 pointed at a codebase. Its tools are things like "read file", "edit file", "search the repo", "run this shell command" and "run the tests".

```
You:   "Add a /health endpoint to the FastAPI app and a test for it."
Agent: reads main.py and tests/ -> edits main.py -> writes tests/test_health.py
       -> runs pytest -> sees a failure -> fixes the import -> runs pytest again -> passes
       -> shows you the diff and a summary
```

Where they run:

| Type | What it means | Examples |
|---|---|---|
| **Terminal / CLI agent** | Runs in your terminal, in your project folder | Claude Code (Anthropic), OpenAI Codex CLI |
| **IDE agent** | Lives inside the editor | Cursor's agent mode, Copilot's agent features, Google Antigravity |
| **Cloud agent** | Runs on a remote machine, often opening a pull request when done | Cloud modes of Codex, Claude Code, Copilot and others |

OpenAI reused the **Codex** name in 2025 for its coding agent, so "Codex" can mean the 2021 model or today's agent depending on context.

## 6. What the 2026 numbers say

Each figure below was checked against its original source on 28 December 2026. Company-reported figures are claims by the company, not independent measurements.

| Fact | Source as given in the report |
|---|---|
| **39%** of respondents used Claude Code at work by mid-2026, up from **18%** in January | JetBrains Developer Ecosystem Survey 2026 (May to July, more than 15,000 professional developers) |
| OpenAI Codex had **over 5 million weekly users** by June 2026 | OpenAI, 2 June 2026 (company-reported) |
| **SpaceX completed its acquisition of Cursor**, for about $60 billion, on 14 August 2026 | Regulatory filing, reported by Bloomberg |
| Agents opened **over 40% of pull requests** on GitHub by September 2026, up from **17%** in March | GitHub Octoverse 2026 (company-reported; GitHub put September's agent-started pull requests at about 110 million) |
| Enterprise spending on coding tools was about **$34 billion a year** (annualised) in September 2026, up from **$4.4 billion** a year earlier | Menlo Ventures, State of Enterprise AI 2026 (annualised run rate as of September 2026; the report says up 7.7 times, which puts the year before at about $4.4 billion) |

The direction is clear even if you discount every number: in about a year, coding agents went from an experiment to a normal part of how software is built.

## 7. What this means for a fresher

If agents write a large share of first drafts, the skills that matter shift:

- **Reading and reviewing code.** You will read far more code than you type. Can you spot a wrong edge case, a slow loop, or a security hole in someone else's (or an agent's) diff?
- **Testing.** Tests are how you know the agent's work is correct. Writing good tests (Lesson 13) is now a core skill, not a chore.
- **System design.** Agents are good at "write this function". Deciding how the pieces fit, where data lives, and what can fail is still mostly your job.
- **Owning the outcome.** "The AI wrote it" is not an excuse in a code review or an incident. Whoever merges it owns it.
- **Fundamentals.** Data structures, SQL, how the web and operating systems work (Lessons 1 to 13 of this manual). You need these to judge what the agent did.
- **Clear writing.** A precise task description gets better results from agents and from human teammates.

In interviews, expect questions like "walk me through this code" or "what's wrong with this function?" as well as "write this function".

## 8. How to vibe code responsibly

| Habit | Why |
|---|---|
| **Use Git, commit often** | If the agent breaks things, `git diff` shows what changed and `git restore` or `git reset` takes you back |
| **Work on a branch** | Keep `main` clean; merge only what you've reviewed |
| **Small steps** | One feature or fix per request. Big vague requests produce big messy diffs |
| **Read every diff before you accept it** | This is the line between vibe coding and engineering |
| **Have tests, and run them** | Ask the agent to write tests first, then make them pass |
| **Keep secrets out** | Never paste API keys or passwords into prompts. Keep them in a `.env` file listed in `.gitignore` |
| **Check new dependencies** | Agents sometimes suggest packages that don't exist or look-alike names (Lesson 13). Verify before installing |
| **Be careful with commands** | Read what an agent wants to run, especially anything that deletes files, touches databases, or pushes code |
| **Know when to type it yourself** | If you've asked three times and it still fails, read the code and fix it by hand |

```bash
# .gitignore
.env
__pycache__/
*.pyc
```

```python
# Load secrets from the environment, never hard-code them
import os
api_key = os.environ["MY_API_KEY"]
```

## 9. A sample workflow

```bash
git checkout -b add-csv-export        # 1. new branch
# 2. Ask the agent: "Add a function export_to_csv(rows, path) in utils.py.
#    Write pytest tests first, including an empty list and non-ASCII names.
#    Don't change other files."
pytest                                # 3. run the tests yourself
git diff                              # 4. read every changed line
# 5. Ask follow-ups: "Why did you use csv.writer instead of pandas here?"
git add -p                            # 6. stage only the parts you understand and want
git commit -m "Add CSV export with tests"
git push origin add-csv-export        # 7. open a pull request; CI runs the tests again
```

For a portfolio project, say honestly in your README which parts were AI-assisted and what you checked. Interviewers increasingly care that you can explain and defend the code, not who typed it.

---

## Key terms

- **AI autocomplete**: inline code suggestions as you type (Copilot, 2021)
- **IDE chat**: asking an AI about your code inside the editor (Cursor and others)
- **Coding agent**: an AI that reads, edits, runs and tests code in a loop
- **Vibe coding**: building by prompting and accepting AI changes, with little reading of the code (Karpathy, Feb 2025)
- **Diff**: the exact lines added and removed by a change
- **HumanEval**: an early benchmark of coding problems checked by tests
- **Secrets hygiene**: keeping keys and passwords out of code, prompts and Git history

## Check yourself

1. What is the difference between Copilot-style autocomplete and a coding agent?
2. What did Karpathy mean by "vibe coding", and when is the strict version a bad idea?
3. Name three skills that matter more for a fresher now that agents write many first drafts.
4. List four habits that keep AI-assisted coding safe.

**Previous:** [Lesson 21](21-multimodal-models.md) · **Next:** [Lesson 23: Open vs closed models, and running models on your own machine](23-open-vs-closed-models-and-running-locally.md)
