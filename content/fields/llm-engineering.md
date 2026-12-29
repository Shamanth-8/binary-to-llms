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
