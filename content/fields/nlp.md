---
name: "Natural language processing"
floor: ai
languages: [python]
books: [M16, M17]
order: 39
---

Computers working with human language.

## What it is

Language is full of double meanings, so early systems with hand-written rules struggled. Today's systems turn words into lists of numbers that hold meaning and learn from huge amounts of text. Many languages still have too little data.

> **Real-life example:** Translation apps, spelling correction and the summary at the top of a long email.

## The main ideas

- **Token:** a piece of a word
- **Embedding:** words as numbers
- **Attention:** which other words matter here
- **Named entity:** spotting people and places
- **Translation:** one language to another

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Count words
2. Tell happy reviews from unhappy ones
3. Use word embeddings
4. Fine-tune a small model

**Build this first:** Sort film reviews into happy and unhappy.

### Level 2: Confident

- Clean and split text
- Train a text classifier
- Use a ready-made transformer

### Level 3: Advanced

- Sequence models and attention
- Evaluate translation and summaries
- Work with a language that has little data

### Level 4: Master's level

- Pretraining and transfer
- Meaning, bias and probing
- Many languages in one model

**A master's-size project:** Build and share a small, well-documented data set for a language you speak, with a baseline.

## Tools you will meet

- Hugging Face Transformers
- spaCy
- NLTK

## Where it can lead

- NLP engineer
- Computational linguist
- AI engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781) (Mikolov and others, 2013). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805) (Devlin and others, 2019). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473) (Bahdanau and others, 2014). Paper. Read it with a question in mind: what has changed since it was published?
4. *Speech and Language Processing* (Jurafsky and Martin, first published 2000). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
