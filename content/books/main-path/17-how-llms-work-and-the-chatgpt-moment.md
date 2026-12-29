# Lesson M17: How LLMs work and the ChatGPT moment

**Era:** 2018 to 2023 · **Time to read:** about 35 minutes

## What you'll learn

- What tokens are and how a tokenizer turns text into numbers
- The one trick behind every LLM: predicting the next token
- What pretraining, parameters and the context window mean
- How temperature and sampling change a model's answers
- Scaling laws, and why bigger models kept getting better
- The path from GPT-1 to ChatGPT, and the race that followed
- Why LLMs "hallucinate"

---

## 1. Tokens: how text becomes numbers

Lesson 1 showed that computers only handle numbers. A **large language model (LLM)** is no different. Before it reads anything, a **tokenizer** cuts the text into pieces called **tokens** and gives each piece an ID.

A token is usually a common word, part of a word, or a punctuation mark. Most modern tokenizers use **byte pair encoding (BPE)**: start from single bytes, then repeatedly merge the pairs that appear most often in the training text, until you have a vocabulary of tens of thousands to a couple of hundred thousand pieces.

```
"Bangalore traffic is unbelievable"
→ ["Bang", "alore", " traffic", " is", " un", "believ", "able"]   (illustrative split)
→ [ID, ID, ID, ID, ID, ID, ID]                                    (one integer per piece)
```

```python
# pip install tiktoken   (OpenAI's open-source tokenizer library)
import tiktoken
enc = tiktoken.get_encoding("cl100k_base")
ids = enc.encode("Bangalore traffic is unbelievable")
print(ids)                          # a short list of integers
print([enc.decode([i]) for i in ids])   # the text piece behind each ID
```

Useful rules of thumb:

- In English, one token is roughly **4 characters**, or about **three quarters of a word**.
- Languages that were rare in the training data, including Kannada and Hindi, often need **more tokens per word**, so the same message costs more and fills the model's memory faster.
- APIs charge **per token** (input and output), so tokens are also money.

Each token ID is then turned into a vector (a list of numbers) called an **embedding**. Lesson 19 explores embeddings in depth.

## 2. The core trick: predict the next token

An LLM does one thing: given the tokens so far, it outputs a **probability for every token in its vocabulary** being the next one.

```
Input:  "The capital of Karnataka is"
Output: " Bengaluru" 0.71, " Bangalore" 0.22, " a" 0.01, ...
```

To write a whole answer, the model picks a token, adds it to the input, and predicts again. This loop is called **autoregressive generation**. Every essay, poem or Python function an LLM writes comes out one token at a time this way.

It sounds too simple to be smart. The surprise of this era was that to predict the next token *well* across billions of documents, a model has to pick up grammar, facts, styles, some reasoning and even code structure.

## 3. Pretraining: reading a large slice of the internet

**Pretraining** is where the model learns. It is shown huge amounts of text (web pages, books, Wikipedia, code, papers) and, at every position, asked to predict the next token. The text supplies its own answers, so no humans need to label anything. This is the **self-supervised learning** Lesson 14 mentioned.

- The model is a **transformer** (Lesson 16), so it can look at all earlier tokens at once using attention.
- Its **parameters** (also called weights) are the numbers adjusted during training. More parameters means more capacity to store patterns.
- GPT-3 was trained on about **300 billion tokens**. Later models used many trillions.
- Pretraining runs for weeks or months on thousands of GPUs and costs millions of dollars, which is why only a few organisations do it from scratch.

The result is a **base model**: brilliant at continuing text, but not yet a helpful assistant. Ask a base model "What is the capital of France?" and it might reply with three more quiz questions, because that's how such text often continues. Turning it into an assistant is Lesson 18.

## 4. The context window

The **context window** is how many tokens the model can look at in one go: your prompt, any documents you paste, the conversation so far, and its own reply.

| Model | Year | Context window |
|---|---|---|
| GPT-3 | 2020 | 2,048 tokens |
| GPT-4 (at launch) | 2023 | 8,192 or 32,768 tokens |
| Later models | 2024 onwards | hundreds of thousands, some around a million |

Anything outside the window is invisible to the model. It has no memory between separate chats unless the application adds one (Lesson 19 shows how).

## 5. Sampling and temperature

The model gives probabilities; something has to choose. That choice is **sampling**, and you control it with a few settings:

- **Temperature**: scales how "sharp" the probabilities are. Low (0 to 0.3) means nearly always pick the top token: focused, repeatable, good for code and facts. High (0.8 to 1.2) spreads the choice: more varied and creative, but more likely to wander.
- **Top-k**: only consider the k most likely tokens.
- **Top-p** (nucleus sampling): only consider the smallest set of tokens whose probabilities add up to p, say 0.9.

```python
import numpy as np

logits = np.array([4.0, 3.0, 1.0, 0.5])          # raw scores for 4 candidate tokens
def probs(logits, temperature):
    z = logits / temperature
    e = np.exp(z - z.max())
    return e / e.sum()

print(probs(logits, 0.2).round(3))   # almost all weight on the first token
print(probs(logits, 1.0).round(3))   # spread out more
```

This is why asking the same question twice can give two different answers.

## 6. Scaling laws: bigger keeps working

Two research results shaped the whole industry:

- **Kaplan et al. (OpenAI, 2020)** found that a model's error falls smoothly and predictably as you increase **parameters, data and compute**, following a power law. That made huge training runs look like a safe bet rather than a gamble.
- **Chinchilla (Hoffmann et al., DeepMind, 2022)** showed most big models were *undertrained*: for a fixed compute budget, you should grow data along with model size. Their 70-billion-parameter Chinchilla, trained on about 1.4 trillion tokens, beat much larger models. The popular takeaway was roughly **20 training tokens per parameter**.

Scaling also brought **in-context learning**: large models could do a new task just from a few examples written in the prompt, with no retraining.

## 7. From GPT-1 to ChatGPT

| Date | Milestone |
|---|---|
| June 2018 | **GPT-1** (OpenAI): about 117 million parameters. Showed that generative pretraining, then fine-tuning, works across many tasks |
| 2019 | **GPT-2**: 1.5 billion parameters. OpenAI first held back the full model over misuse worries, then released it in stages during the year |
| 2020 | **GPT-3**: **175 billion parameters**. The paper "Language Models are Few-Shot Learners" showed strong few-shot ability; offered through a paid API |
| Jan / Mar 2022 | **InstructGPT**: GPT-3 fine-tuned to follow instructions using human feedback. OpenAI made these models the API default in January; the paper followed in March. Labellers preferred a 1.3-billion-parameter InstructGPT over the 175-billion GPT-3 |
| 30 Nov 2022 | **ChatGPT** launches as a free "research preview", built on a GPT-3.5 model and trained with the same human-feedback method |
| Jan 2023 | ChatGPT reaches an estimated **100 million users in about two months** (a widely reported analyst estimate), one of the fastest-growing consumer apps ever |
| Mar 2023 | **GPT-4**: much stronger reasoning, accepts images as input. OpenAI did not disclose its size |

What made ChatGPT the moment, rather than GPT-3? The model was not hugely bigger. The difference was **the chat interface plus instruction tuning**: anyone could type a question in plain language and get a helpful, polite answer for free.

## 8. The race that followed

Within months, every big tech company and many startups were shipping LLMs:

- **Microsoft** put OpenAI's models into Bing search (February 2023) and later into Office and Windows.
- **Meta** released **LLaMA** (February 2023) to researchers; its weights leaked publicly within a week and sparked a wave of open models you can run yourself (Lesson 23).
- **Anthropic** launched **Claude** (March 2023).
- **Google** launched **Bard** (2023), then announced the **Gemini** model family (December 2023), and later renamed Bard to Gemini.

New versions now arrive every few months. Check the daily updates folder for the latest versions.

## 9. Hallucination

An LLM is trained to produce *plausible* next tokens, not *true* ones. When it doesn't know, it often still writes something fluent and confident. This is called **hallucination**: invented facts, fake citations, wrong numbers, libraries that don't exist.

A famous case: in 2023 a lawyer in New York submitted a court brief with case citations made up by ChatGPT and was sanctioned by the judge.

How people reduce it:

- Give the model the source material in the prompt (retrieval, Lesson 19)
- Let it call tools such as search or a calculator (Lesson 20)
- Ask it to cite sources, and check them
- Treat outputs as drafts to verify, especially for facts, law, medicine and money

---

## Key terms

- **Token / tokenizer**: a chunk of text with an ID / the program that splits text into tokens
- **Next-token prediction**: the training goal and the generation method of an LLM
- **Pretraining**: self-supervised training on huge text; produces a **base model**
- **Parameters**: the learned numbers inside the model
- **Context window**: the maximum number of tokens the model sees at once
- **Temperature, top-k, top-p**: settings that control how random the output is
- **Scaling laws**: the predictable link between size, data, compute and quality
- **Hallucination**: confident but false output

## Check yourself

1. Why might the same sentence cost more tokens in Kannada than in English?
2. Explain in two lines how an LLM writes a 200-word answer.
3. What did Chinchilla show that changed how models were trained?
4. GPT-3 existed for two years before ChatGPT. What made ChatGPT take off?

**Previous:** [Lesson 16](16-transformers-the-road-to-2022.md) · **Next:** [Lesson 18: Teaching a model to be useful: prompting, fine-tuning and RLHF](18-prompting-fine-tuning-and-rlhf.md)
