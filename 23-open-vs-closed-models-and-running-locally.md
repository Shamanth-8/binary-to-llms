# Lesson M23: Open vs closed models, and running models on your own machine

**Era:** 2023 to today · **Time to read:** about 30 minutes

## What you'll learn

- The difference between closed (API-only) models and open-weight models
- Why "open weights" is not the same as "open source", and what licences mean
- The main open-weight families, including India's Sarvam
- Quantization, GGUF, llama.cpp, Ollama and Hugging Face
- Roughly how much memory a model needs, and how to run one locally
- What "mixture of experts" and names like "35B-A3B" mean
- How to choose between a closed API and an open model

---

## 1. Two ways to get a model

| | **Closed models** | **Open-weight models** |
|---|---|---|
| How you use it | Through an API or app; the company runs it | Download the weights and run them yourself (or use a host) |
| Examples | OpenAI (GPT models), Anthropic (Claude), Google (Gemini) | Meta (Llama), Mistral, Alibaba (Qwen), DeepSeek, Moonshot (Kimi) |
| You can see the weights? | No | Yes |
| Cost | Pay per token | Free to download; you pay for hardware or hosting |
| Data privacy | Data goes to the provider (under their terms) | Can stay entirely on your machine or servers |
| Customisation | Limited to what the API offers | Full fine-tuning possible |
| Typical quality | Usually the very best at any moment | Close behind (see Lesson 24) |

Remember from Lesson 17: a model's **weights** are the billions of numbers learned in training. Whoever has the weights can run the model.

## 2. A short history of open weights

| When | Event |
|---|---|
| Feb 2023 | **Meta's LLaMA** released to researchers; the weights leaked publicly within weeks |
| Mar 2023 | **llama.cpp** (Georgi Gerganov) runs LLaMA on ordinary laptops using the CPU |
| Jul 2023 | **Llama 2** released for commercial use under Meta's own licence |
| Sep 2023 | **Mistral** (a French startup) releases Mistral 7B under the Apache 2.0 licence |
| Dec 2023 | Mistral's **Mixtral** popularises mixture-of-experts in open models |
| 2023 onward | **Alibaba's Qwen** family grows into one of the most-used open model families |
| Jan 2025 | **DeepSeek's** R1 reasoning model, released openly, shows open models can compete near the frontier |
| 2025 onward | **Moonshot AI's Kimi** models join the leading open-weight releases |
| 18 Feb 2026 | **Sarvam AI** (Bengaluru) launches Sarvam-30B and Sarvam-105B at the India AI Impact Summit and says both will be open-sourced (reported by Business Today) |

Chinese labs (Qwen, DeepSeek, Moonshot and others) have become a major force in open weights.

## 3. "Open weights" vs "open source"

These words get mixed up, and it matters for real projects.

- **Open weights:** you can download and run the trained model. You usually do **not** get the training data or the full training code.
- **Open source** (in the strict sense from Lesson 13): you can use, study, change and share it freely. For AI, the Open Source Initiative published an Open Source AI Definition in 2024 that also expects enough information about the training data to rebuild the model. Few big models meet that bar.

Always check the **licence** before using a model in a product:

| Licence type | What it usually allows | Examples |
|---|---|---|
| **Apache 2.0 / MIT** | Commercial use, modification, redistribution, with attribution | Many Mistral and Qwen models, DeepSeek R1 (MIT) |
| **Custom licence** | Usually commercial use, but with conditions: user-count limits, naming rules, banned uses | Meta's Llama licences |
| **Research / non-commercial** | Experiments only, not products | Some releases, often early ones |

Interview tip: if you say "we used Llama because it's open source", a careful interviewer may ask "which licence?". Know the answer.

## 4. Where to find models: Hugging Face

**Hugging Face** is the "GitHub of models". It hosts hundreds of thousands of models and datasets, each with a **model card** (what it is, how it was trained, licence, limits). Its `transformers` Python library loads most of them in a few lines.

```python
from transformers import pipeline
gen = pipeline("text-generation", model="Qwen/Qwen2.5-0.5B-Instruct")   # a tiny model
print(gen("Explain overfitting in one sentence.", max_new_tokens=60)[0]["generated_text"])
```

## 5. Quantization: making models fit

A model's weights are usually stored as 16-bit numbers (2 bytes each). **Quantization** stores them with fewer bits, such as 8-bit or **4-bit**, trading a little quality for a lot less memory and faster speed on modest hardware.

Rule of thumb: **memory for weights ≈ number of parameters × bytes per parameter**, plus extra for the context (the "KV cache") and the program itself.

| Model size | 16-bit | 8-bit | 4-bit |
|---|---|---|---|
| 7B to 8B parameters | about 14 to 16 GB | about 7 to 8 GB | about 4 to 5 GB |
| 70B parameters | about 140 GB | about 70 GB | about 35 to 40 GB |

So a 7B or 8B model at 4-bit runs on a laptop with **16 GB of RAM** comfortably (8 GB is tight), or on a GPU with about **6 to 8 GB of VRAM**. A GPU is much faster; a CPU works, just slower. Apple Silicon Macs do well because their memory is shared between CPU and GPU.

Common formats:

- **GGUF:** the file format used by llama.cpp and tools built on it. Filenames show the quantization, for example `Q4_K_M` (a popular 4-bit setting).
- Others you may see: GPTQ, AWQ, and MLX (for Apple Silicon).

## 6. Running a model locally with Ollama

**Ollama** (2023) wraps llama.cpp-style engines in a simple tool. It downloads a quantized model and runs it with one command.

```bash
ollama run llama3.2          # downloads a small Llama model, then opens a chat
>>> Explain a confusion matrix to a beginner.
```

Ollama also runs a local server (by default at `http://localhost:11434`), so your Python code can call it like an API, with no internet and no per-token bill:

```python
# pip install ollama
import ollama

reply = ollama.chat(
    model="llama3.2",
    messages=[{"role": "user", "content": "Give three ideas for a pandas practice project."}],
)
print(reply["message"]["content"])
```

Other popular tools: **llama.cpp** itself (most control), **LM Studio** (a desktop app with a GUI), and **vLLM** (for serving models fast on GPU servers).

## 7. Mixture of experts (MoE)

In a normal ("dense") model, every parameter is used for every token. In a **mixture-of-experts** model, each layer has many small "expert" sub-networks and a **router** that picks only a few experts for each token.

Model names often show this. **"35B-A3B"** means:

- **35B total** parameters stored in the model
- about **3B active** parameters used for each token

Why it matters:

- **Speed and cost per token** are closer to a 3B model, so MoE models are fast for their size.
- **Memory** is still closer to a 35B model, because all the experts must be loaded, even if only a few run at a time.

Many leading open and closed models are believed to use MoE.

## 8. When to use which

| Situation | Good choice |
|---|---|
| You need the best possible quality, fast, with no setup | A closed API |
| A prototype or hackathon demo | A closed API, or a hosted open model |
| Sensitive data that must not leave your machines (health, finance, government) | An open-weight model you host yourself |
| Very high volume of simple tasks (classification, extraction) | A small open model, possibly fine-tuned, can be much cheaper |
| No internet, or on-device apps | A small quantized open model |
| Learning how LLMs really work | Run open models locally and experiment |
| Indian languages | Test both; also try India-focused models such as Sarvam's |

Many real systems mix both: a small local model for routine work and a closed frontier model for the hard cases.

## 9. A fresher project idea

Run a 4-bit 7B or 8B model with Ollama, build a small RAG app over your college notes (Lesson 19), and compare its answers, speed and cost with a closed API on the same 20 questions. Write up the results in a table. That one project shows you understand quantization, local inference, RAG and evaluation.

---

## Key terms

- **Closed model**: used only through the provider's API or app
- **Open-weight model**: weights you can download and run yourself
- **Licence (Apache 2.0, MIT, custom)**: the legal terms for using a model
- **Hugging Face / model card**: the main model hub / a model's description page
- **Quantization**: storing weights with fewer bits (8-bit, 4-bit) to save memory
- **GGUF**: the model file format used by llama.cpp and Ollama
- **llama.cpp / Ollama**: tools for running models on ordinary computers
- **VRAM**: memory on a graphics card
- **Mixture of experts (MoE)**: a model where only a few expert sub-networks run per token; "35B-A3B" means 35B total, about 3B active

## Check yourself

1. Give two advantages of an open-weight model and two of a closed API.
2. Roughly how much memory does an 8B model need at 16-bit and at 4-bit?
3. Why is "open weights" not always the same as "open source"?
4. A model is called "35B-A3B". What does that mean for its speed and its memory use?

**Previous:** [Lesson 22](22-coding-agents-and-vibe-coding.md) · **Next:** [Lesson 24: Where things stand now](24-where-things-stand-now.md)
