---
name: "LLM and AI engineering"
floor: ai
languages: [python, typescript]
books: [T7, M17, M19, M20]
order: 37
---

Building useful apps on top of large language models.

## What it is

A large language model predicts the next piece of text, and that simple skill can answer, summarise and write code. AI engineers connect a model to real documents and tools, check its answers and keep cost and mistakes under control.

> **Real-life example:** A help desk assistant that reads the company's own manual before it answers, and shows the page it used.

## The main ideas

- **Token:** a small piece of text
- **Prompt:** your instructions
- **RAG:** look it up first, then answer
- **Tool use:** letting the model call your code
- **Evaluation:** testing answers on many examples

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Call a model from code
2. Write clear prompts
3. Add your own documents
4. Add tools
5. Test on fifty real questions

**Build this first:** A chatbot that answers questions about one PDF and names the page.

### Level 2: Confident

- Get structured answers from a model
- Search your own documents
- Keep a test set of real questions

### Level 3: Advanced

- Judge retrieval and answers separately
- Give a model tools safely
- Fine-tune a small open model

### Level 4: Master's level

- Transformer internals
- Training from human feedback
- Fast and cheap inference

**A master's-size project:** Build a question-answering system over one body of documents and find out exactly when and why it fails.

## Learn it, level by level

**1. Beginner.** LLM engineering builds useful apps on top of large language models. You send a **prompt** (instructions plus context) and get text back. Models only know what was in their training data and what you put in the prompt.

**2. Confident.** Good apps give the model the right context: **retrieval-augmented generation (RAG)** searches your documents and pastes the best passages into the prompt. **Tools** let the model call functions (a calculator, a database). Always check outputs; models can state wrong things confidently.

**3. Advanced.** Advanced work: evaluation sets and automatic graders, structured outputs, agents with tool loops, cost and latency control, caching, guardrails against prompt injection, and fine-tuning when prompting is not enough.

**4. Master's level.** Master's level: model internals, alignment, efficient serving, and research on reliable reasoning and evaluation.

## See it in code

```python
import math, re
from collections import Counter

docs = ["Refunds are processed within 7 working days to the original payment method.",
        "Orders above Rs 499 get free delivery in Bengaluru and Mysuru.",
        "You can cancel an order until it is out for delivery."]
vec = lambda t: Counter(re.findall(r"[a-z0-9]+", t.lower()))

def cosine(a, b):
    dot = sum(a[w] * b[w] for w in a)
    return dot / (math.sqrt(sum(v * v for v in a.values())) * math.sqrt(sum(v * v for v in b.values())) or 1)

question = "How many days do refunds take?"
best = max(docs, key=lambda d: cosine(vec(question), vec(d)))     # the retrieval step of RAG
prompt = f"Answer using only this context.\nContext: {best}\nQuestion: {question}"
print(prompt)
```

**What you should see:** The refund passage is picked from three documents and placed in a prompt. A real RAG app uses embeddings for retrieval and sends this prompt to an LLM.

```text
Answer using only this context.
Context: Refunds are processed within 7 working days to the original payment method.
Question: How many days do refunds take?
```

## Tools you will meet

- A model API
- Hugging Face
- A vector database
- An evaluation set

## Where it can lead

- AI engineer
- LLM application developer
- Prompt and evaluation engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Attention Is All You Need](https://arxiv.org/abs/1706.03762) (Vaswani and others, 2017). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) (Brown and others, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) (Lewis and others, 2020). Paper. Read it with a question in mind: what has changed since it was published?
4. [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155) (Ouyang and others, 2022). Paper. Compare it with the one before. What does it do better, and what does it give up?
5. [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685) (Hu and others, 2021). Paper. Read it last, and explain it to a friend in five minutes.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
