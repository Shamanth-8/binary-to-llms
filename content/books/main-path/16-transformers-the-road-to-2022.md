# Lesson M16: Attention is all you need: transformers and the road to 2022

**Era:** 2014 to 2022 · **Time to read:** about 35 minutes

## What you'll learn

- The problem with reading text one word at a time
- What "attention" means, with a tiny worked example
- How the transformer (2017) is built, block by block
- The split into BERT-style and GPT-style models
- Why "pretrain once, adapt everywhere" changed how AI is built
- The milestones from 2017 to 2022 that set up ChatGPT

---

## 1. The bottleneck in 2014

By 2014, translation systems used two LSTMs (Lesson 15): an **encoder** read the English sentence word by word and squeezed it into one fixed-size vector, and a **decoder** unrolled that vector into French. This was called **sequence-to-sequence** (seq2seq), from Ilya Sutskever and colleagues at Google in 2014.

The problem: an entire sentence, or paragraph, had to fit into one vector. Long sentences came out garbled. And because LSTMs read one word at a time, training couldn't be spread across a GPU's thousands of cores.

## 2. Attention: look back at what matters

In 2014 Dzmitry Bahdanau, Kyunghyun Cho and Yoshua Bengio added **attention**. Instead of relying on one squeezed vector, the decoder could look back at **every** encoder word and decide which ones matter for the word it's producing right now.

Think of translating "The cat sat on the mat because **it** was tired". To handle "it", you glance back and notice it refers to "cat", not "mat". Attention is that glance, learned from data.

## 3. How attention works (simplified)

Each word gets three vectors, made by multiplying its embedding by three learned weight matrices:

- **Query (Q):** "what am I looking for?"
- **Key (K):** "what do I contain?"
- **Value (V):** "what information do I pass on if chosen?"

For each word, compare its query with every word's key (a dot product), turn the scores into percentages with **softmax**, and take a weighted average of the values.

```python
import numpy as np

def softmax(x):
    e = np.exp(x - x.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

def attention(Q, K, V):
    d = Q.shape[-1]
    scores = Q @ K.T / np.sqrt(d)    # how well each query matches each key
    weights = softmax(scores)        # each row sums to 1
    return weights @ V, weights

np.random.seed(0)
x = np.random.randn(4, 8)            # 4 tokens, 8 numbers each
Wq, Wk, Wv = (np.random.randn(8, 8) for _ in range(3))
out, w = attention(x @ Wq, x @ Wk, x @ Wv)
print(w.round(2))                    # 4x4 grid: who attends to whom
```

That 4×4 grid is the heart of every modern LLM. Every token looks at every other token in one step, which is exactly the kind of big matrix multiplication GPUs are built for.

## 4. The transformer (2017)

In June 2017 eight researchers at Google published **"Attention Is All You Need"** (Ashish Vaswani and colleagues). Their claim: drop the RNN completely and build the whole model from attention.

A transformer block has:

1. **Multi-head self-attention:** run several attention "heads" in parallel; one might track grammar, another who "it" refers to.
2. **Feed-forward network:** a small MLP applied to each token separately.
3. **Residual connections and layer normalisation:** the stabilising tricks from Lesson 15.

Stack the block many times (6 in the original, around 100 in large models today). Because attention by itself ignores word order, **positional encodings** are added so the model knows "dog bites man" from "man bites dog".

| | RNN / LSTM | Transformer |
|---|---|---|
| Reads text | One token at a time | All tokens at once |
| Training on GPUs | Hard to parallelise | Highly parallel |
| Long-range links | Fade over distance | Any token can attend to any other |
| Cost | Grows linearly with length | Attention grows with length squared |

That last row still matters: it's why "context window" size is a big deal (Lesson 17).

## 5. Two families: understand vs generate

The original transformer had an encoder and a decoder. Researchers soon found each half useful on its own.

### Encoder-only: BERT (Google, 2018)

**BERT** reads the whole sentence in both directions and learns by filling in masked words ("The [MASK] sat on the mat"). It's great at **understanding**: classification, search ranking, named-entity recognition. Google started using BERT in Search in 2019. Many data science jobs still use BERT-style models for text classification because they're small and cheap.

### Decoder-only: GPT (OpenAI, 2018 onward)

**GPT** (Generative Pre-trained Transformer) reads left to right and learns one task: **predict the next token**. That sounds limited, but to predict the next word of every kind of text well, a model has to pick up grammar, facts, reasoning patterns and style. Decoder-only is the design of almost every chatbot today.

### Encoder-decoder: T5 (Google, 2019)

**T5** framed every task as text in, text out ("translate English to German: ...", "summarize: ..."). Still used for translation and summarisation.

## 6. The big shift: pretrain once, adapt everywhere

Before 2018, you trained a new model from scratch for each task, with your own labelled data. Transformers brought a new recipe:

1. **Pretrain** one big model on a huge amount of unlabelled text (books, Wikipedia, the web). Expensive, done once.
2. **Fine-tune** it on a small labelled dataset for your task. Cheap, done many times.

This is **transfer learning**, and the pretrained model came to be called a **foundation model** (a term from Stanford researchers in 2021). For a fresher, this is the most important mental model in modern ML: you almost never train from scratch; you start from a pretrained model and adapt it.

```python
from transformers import pipeline     # Hugging Face library

clf = pipeline("sentiment-analysis")  # downloads a small pretrained model
print(clf("The new metro line saves me an hour every day"))
# [{'label': 'POSITIVE', 'score': 0.99...}]
```

## 7. Bigger turned out to be better

OpenAI kept scaling GPT up:

| Year | Model | Parameters | What surprised people |
|---|---|---|---|
| 2018 | GPT-1 | about 117 million | Pretraining helps many tasks |
| 2019 | GPT-2 | 1.5 billion | Wrote convincing paragraphs; released in stages over misuse worries |
| 2020 | GPT-3 | 175 billion | **Few-shot learning:** give a few examples in the prompt and it does a new task with no fine-tuning |

In 2020 OpenAI researchers (Jared Kaplan and colleagues) published **scaling laws**: loss falls smoothly and predictably as you add parameters, data and compute. That turned AI progress into something companies could plan and budget for, and started the race to build ever-larger GPU clusters. Lesson 17 covers this in more depth.

## 8. Transformers spread beyond text

- **2020:** the **Vision Transformer (ViT)** cut images into patches and treated them like words (Lesson 21).
- **2020:** DeepMind's **AlphaFold 2** used attention to predict protein structures, a 50-year-old biology problem; its creators later shared the 2024 Nobel Prize in Chemistry.
- **2021:** OpenAI's **Codex** (GPT trained on code) powered **GitHub Copilot** (Lesson 22).
- **2021:** **CLIP** and **DALL-E** linked images and text (Lesson 21).

By 2022 the transformer was the default architecture for almost everything in AI.

## 9. 2022: the year before the explosion

- **January 2022:** OpenAI's **InstructGPT** showed that a smaller model fine-tuned with human feedback (RLHF, Lesson 18) was preferred by people over the raw 175B GPT-3. Being helpful mattered more than being huge.
- **January 2022:** Google's **chain-of-thought** paper showed that asking models to reason step by step improved maths answers.
- **2022:** DeepMind's **Chinchilla** showed most big models were under-trained: for a fixed budget, use more data and fewer parameters.
- **April and August 2022:** DALL-E 2 and **Stable Diffusion** made image generation public.
- **September 2022:** OpenAI's **Whisper** speech recognition was released openly.
- **30 November 2022:** OpenAI released **ChatGPT**, a GPT-3.5 model fine-tuned for conversation.

That is where the "pre-AI" world ends and the world you're job hunting in begins. Lesson 17 picks up from ChatGPT.

---

## Key terms

- **Seq2seq / encoder / decoder**
- **Attention / self-attention / query, key, value / softmax / multi-head**
- **Transformer / positional encoding**
- **BERT (encoder-only) / GPT (decoder-only) / T5 (encoder-decoder)**
- **Pretraining / fine-tuning / transfer learning / foundation model**
- **Few-shot learning / scaling laws**
- **ViT / AlphaFold**

## Check yourself

1. What problem with LSTMs did attention, and later the transformer, solve?
2. In attention, what roles do the query, key and value play?
3. Why is BERT better for classification and GPT better for chat?
4. What is "pretrain once, adapt everywhere", and why does it mean you rarely train from scratch?

**Previous:** [Lesson 15](15-deep-learning.md) · **Next:** [Lesson 17: How LLMs work and the ChatGPT moment](17-how-llms-work-and-the-chatgpt-moment.md)
