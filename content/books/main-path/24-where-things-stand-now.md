# Lesson M24: Where things stand now

**Era:** late 2026 · **Time to read:** about 25 minutes

> Written 27 December 2026. This is the one lesson the daily update refreshes; see the updates folder for what changed since.

## What you'll learn

- Who leads the frontier, and how close open-weight models are
- The big trends: reasoning models, agents, coding agents, multimodal
- India's sovereign AI push
- The problems nobody has solved yet
- Where regulation stands
- What a fresher in data science or ML should learn next, and how to keep up

---

## 1. The frontier: three labs trading the lead

At the very top, three companies keep leapfrogging each other: **OpenAI**, **Anthropic** and **Google** (Google DeepMind). A new release from one often takes first place on benchmarks, and another takes it back weeks or even days later.

One example: on **Epoch AI's Capabilities Index**, a score that combines many benchmarks, the top ten places in late December 2026 all belonged to these three companies, and first place changed hands within days (this ranking comes from Qualiteg's 21 December summary of the index; the live index changes often).

What this means in practice:

- "Which model is best?" has a short shelf life. Learn to **test models on your own task** instead of trusting last month's leaderboard.
- Model families (GPT, Claude, Gemini) matter more than exact version numbers, which change constantly.

## 2. Open-weight models: close behind

Open-weight models (Lesson 23) trail the frontier, but not by much. Epoch AI's own analysis (May 2026) found that the best open-weight models have trailed the best closed models by **about four months** on average during 2026. Recent open releases have come from **Moonshot AI**, **Mistral** (working with **NVIDIA**), **Tencent**, **Alibaba's Qwen** team, and **Amazon**, alongside other labs such as DeepSeek and Meta.

For many everyday tasks (summaries, extraction, classification, RAG over your documents), a good open model is now more than enough, and it can run on your own hardware.

## 3. The big trends

| Trend | Where it stands | Lesson |
|---|---|---|
| **Reasoning models** | Models that "think" step by step before answering are now standard across the leading labs, usually with a setting for how long to think | [18](18-prompting-fine-tuning-and-rlhf.md) |
| **Agents** | Models that use tools, browse, and carry out multi-step tasks are the main growth area | [20](20-tool-use-and-agents.md) |
| **Coding agents** | The fastest-moving agent category; agents now write and open a large share of code changes | [22](22-coding-agents-and-vibe-coding.md) |
| **Multimodal** | Reading images and documents, voice conversation, and image and video generation are normal features | [21](21-multimodal-models.md) |
| **Long context and RAG** | Models can read very long inputs, but retrieval (RAG) is still used to ground answers in your own data | [19](19-rag-embeddings-and-vector-databases.md) |
| **Small and local models** | Capable models run on laptops and phones | [23](23-open-vs-closed-models-and-running-locally.md) |

## 4. India's sovereign AI push

India wants its own AI capability, not only access to foreign models, especially for Indian languages and public services.

- **IndiaAI Mission:** approved by the Union Cabinet in March 2024 with an outlay of about ₹10,372 crore, covering shared GPU compute, datasets, startups, skills and home-grown foundation models.
- **India AI Impact Summit (February 2026):** Indian teams showed their own models.
  - **Sarvam AI** (Bengaluru) launched Sarvam-30B and Sarvam-105B and said both would be open-sourced.
  - **BharatGen**, a government-backed effort led by academic institutions, showed its multilingual work.
  - **Gnani.ai** (Bengaluru), known for voice AI, showed its models.
- Focus areas: the 22 scheduled Indian languages, speech (many users prefer voice), and use in government, agriculture, health and finance.

For a Bangalore-based fresher this is good news: Indian-language data, speech, and evaluation skills are in demand locally.

## 5. Open problems

These are unsolved, and many jobs exist because of them:

- **Hallucination:** models still state false things confidently. RAG, citations, tool use and checking help, but don't eliminate it.
- **Cost and energy:** training and running large models needs huge data centres, chips and electricity. Making models cheaper and more efficient is a major research and business goal.
- **Evaluation:** public benchmarks saturate quickly and can leak into training data. Companies need people who can build honest, task-specific evaluations.
- **Safety and prompt injection:** agents that read web pages, emails or files can be tricked by hidden instructions inside that content (prompt injection). There is no complete fix yet; systems limit what agents can do and ask humans to confirm risky steps.
- **Jobs:** AI is changing entry-level work, especially in coding and support. The honest picture is uncertain: some tasks shrink, new roles appear (AI engineering, evaluation, data work), and people who can use these tools well have an advantage.
- **Bias and fairness:** models can reflect and amplify biases in their training data, including across languages and regions.

## 6. Regulation

- **European Union:** the **EU AI Act** entered into force in **August 2024**. Its obligations phase in over several years: bans on some uses came first (from February 2025), rules for general-purpose AI models followed (from August 2025), and most other requirements come later. The EU has also discussed adjusting parts of the timeline, so check the current status before relying on a date.
- **Elsewhere:** other countries, including the US, China and India, take different approaches, from binding rules on specific uses to voluntary guidelines. These change often; the daily updates will track major moves.

If you build ML systems that affect people (credit, hiring, health), expect questions about data sources, fairness testing and documentation. Those are becoming normal engineering requirements.

## 7. What a fresher should learn next

A short, practical list, in roughly this order:

1. **Solid Python and SQL.** Still the base of almost every data and AI job (Guide G2 and Lesson M11).
2. **Classic ML done properly.** Train/test splits, metrics, feature engineering, gradient boosting on tabular data (Lesson 14). Many company problems are still tables, not chatbots.
3. **Build with LLM APIs.** Prompting, structured output (JSON), tool calls, and handling errors and costs.
4. **RAG end to end.** Chunking, embeddings, a vector store, and measuring answer quality (Lesson 19).
5. **Evaluation.** Build a small test set for your app and track scores as you change prompts or models. This skill stands out in interviews.
6. **One agent project.** A small agent with two or three tools, with logging and guardrails (Lesson 20).
7. **Run an open model locally.** Ollama plus a quantized model (Lesson 23).
8. **Engineering basics.** Git, tests, Docker, a simple FastAPI service, and deploying something people can use (Lesson 13).
9. **Use coding agents responsibly.** Read diffs, write tests, own the result (Lesson 22).

Two or three finished, well-documented projects beat ten half-done ones.

## 8. How to keep up

- **This guide's daily updates:** the `updates/` folder gets one short file per day, each item tied to the lesson it belongs to.
- **Primary sources:** official blogs and release notes from the AI labs, and model cards on Hugging Face.
- **Papers:** arXiv for new research; read the abstract and figures first.
- **Independent trackers:** groups like Epoch AI that measure progress across models, rather than one company's claims.
- **Trusted news:** established tech and business publications, including Indian outlets for IndiaAI and startup news.
- **Hands-on:** when something new launches, try it on a task you already know well. Ten minutes of testing teaches more than an hour of hype.

A useful habit: for any big claim, ask "who measured this, and could they be biased?" Company-reported numbers are a starting point, not proof.

---

## Key terms

- **Frontier model**: one of the most capable models available at a given time
- **Capabilities index**: a combined score across many benchmarks used to rank models
- **Reasoning model**: a model that works through a problem step by step before answering
- **Sovereign AI**: a country building its own AI models, compute and data
- **IndiaAI Mission**: India's national programme for AI compute, data, models and skills
- **Prompt injection**: hidden instructions in content that try to hijack an AI system
- **EU AI Act**: the European Union's law regulating AI by level of risk

## Check yourself

1. Why is "which model is best?" a question with a short shelf life?
2. Roughly how far behind the frontier were the best open-weight models during 2026?
3. Name two Indian organisations that showed AI models at the February 2026 summit.
4. Pick three items from the "learn next" list and say why each matters for a data science job.

**Previous:** [Lesson 23](23-open-vs-closed-models-and-running-locally.md) · **Next:** [Back to the start: README](../../reference/contents.md)
