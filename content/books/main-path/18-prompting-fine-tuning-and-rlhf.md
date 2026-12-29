# Lesson M18: Teaching a model to be useful: prompting, fine-tuning and RLHF

**Era:** 2017 to today · **Time to read:** about 35 minutes

## What you'll learn

- How to steer a model with prompts: few-shot, chain-of-thought and system prompts
- What fine-tuning, instruction tuning and LoRA are, and when to use them
- How RLHF turns a base model into a helpful assistant
- Newer alignment methods: DPO and Constitutional AI
- How "reasoning models" learned to think before answering

---

## 1. The problem: a base model is not an assistant

Lesson 17 ended with a **base model**: it can continue any text, but it doesn't follow instructions, doesn't know when to stop, and will happily continue harmful or nonsense text. There are three main levers to make it useful, from cheapest to most expensive:

| Lever | What changes | Cost | Typical use |
|---|---|---|---|
| **Prompting** | Only the input text | Free to try | Every project starts here |
| **Fine-tuning** | Some or all of the weights | Hours on GPUs, needs data | Fixed style, format or narrow skill |
| **RL from feedback** | The weights, guided by preferences or rewards | Large teams and budgets | Making a general assistant helpful and safe |

## 2. Prompt engineering

A **prompt** is everything you send the model. **Prompt engineering** is writing it so the model does what you want.

**Zero-shot**: just ask.

```
Classify this review as positive or negative: "Delivery was late and the food was cold."
```

**Few-shot**: show a few examples first. GPT-3 (2020) made this famous; the model copies the pattern without any retraining.

```
Review: "Loved the biryani!"          → positive
Review: "Waited 90 minutes."          → negative
Review: "Delivery was late and cold." →
```

**Chain-of-thought (CoT)**: Wei et al. at Google (2022) showed that if the examples include step-by-step working, large models get much better at maths and logic. A follow-up paper the same year found that simply adding "Let's think step by step" helped too.

**System prompts**: chat models take a separate **system** message that sets the role, rules and tone for the whole conversation. The user then sends normal messages.

```python
messages = [
    {"role": "system", "content": "You are a concise tutor for B.Tech students. "
                                  "Answer in under 100 words and show one example."},
    {"role": "user",   "content": "What is overfitting?"},
]
# response = client.chat(messages=messages)   # same idea in every provider's API
```

Practical tips that work across models:

- Be specific about the task, the audience and the output format (for example "return JSON with keys name and score")
- Give context and source material rather than hoping the model knows it
- Break big tasks into steps
- Test prompts on several inputs, like you would test code

## 3. Fine-tuning

**Fine-tuning** means continuing training on a smaller, focused dataset so the model's weights change.

- **Supervised fine-tuning (SFT)**: train on example pairs of (prompt, ideal answer). If you have 2,000 examples of support tickets and perfect replies, the model learns that style.
- **Instruction tuning**: SFT on many different tasks phrased as instructions ("Summarise this", "Translate to Hindi", "Write a SQL query for..."). Google's **FLAN** (2021) showed this makes models much better at following instructions they have never seen. It is the first step in turning a base model into a chat model.

### LoRA: fine-tuning on a budget

Full fine-tuning updates every parameter, which needs huge memory. **LoRA (Low-Rank Adaptation)**, from Microsoft researchers in 2021, freezes the original weights and trains two small matrices per layer whose product is added on top.

```python
d, r = 4096, 8                      # layer size, LoRA rank
full = d * d                        # parameters in one full weight matrix
lora = d * r + r * d                # two thin matrices A (d x r) and B (r x d)
print(full, lora, round(full / lora))   # 16,777,216 vs 65,536, about 256x fewer
```

Benefits: training fits on a single GPU for many model sizes, and the result is a small "adapter" file you can swap in and out. **QLoRA** (2023) went further by loading the frozen model in 4-bit precision. With Hugging Face's `peft` library it looks like this:

```python
from peft import LoraConfig, get_peft_model
config = LoraConfig(r=8, lora_alpha=16, target_modules=["q_proj", "v_proj"],
                    lora_dropout=0.05, task_type="CAUSAL_LM")
model = get_peft_model(base_model, config)    # only the adapter weights will train
```

**When to fine-tune:** you need a consistent format, tone or narrow skill that prompting can't reliably get, and you have hundreds to thousands of good examples. **When not to:** to teach the model new or changing facts. For that, retrieval (Lesson 19) is cheaper and easier to update.

## 4. RLHF: learning from human preferences

It's hard to write down what a "good answer" is, but people can easily say which of two answers is better. **Reinforcement learning from human feedback (RLHF)** uses exactly that.

- **2017**: Christiano et al. (OpenAI and DeepMind) trained agents, for example a simulated robot doing a backflip, using only humans' choices between pairs of short video clips.
- **2022**: OpenAI's **InstructGPT** applied the method to language models, and the same recipe produced ChatGPT.

The InstructGPT recipe has three steps:

1. **SFT**: fine-tune the base model on answers written by human labellers.
2. **Reward model**: the model writes several answers per prompt; humans rank them; a separate model is trained to predict those rankings as a score.
3. **Reinforcement learning**: the LLM generates answers, the reward model scores them, and an RL algorithm (PPO) nudges the LLM towards higher scores, with a penalty for drifting too far from the original model.

This is the reinforcement learning from Lesson 14: the LLM is the agent, writing text is the action, and the reward model gives the reward.

RLHF made models more helpful, more honest about uncertainty and better at refusing harmful requests. Its weaknesses: human labelling is slow and costly, and models can learn to please the reward model (for example by being overly long or flattering) rather than to be correct. This is called **reward hacking**.

## 5. Simpler and scalable alternatives

- **DPO (Direct Preference Optimization, 2023)**: Rafailov et al. at Stanford showed you can train directly on the preference pairs ("answer A beat answer B") with a simple classification-style loss. No separate reward model, no RL loop. It became popular, especially for open models, because it is stable and cheap.
- **Constitutional AI (Anthropic, 2022)**: instead of humans labelling every harmful example, the model is given a written list of principles (a "constitution"). It critiques and revises its own answers against those principles, and AI-generated preferences then train it. This is called **RLAIF** (RL from AI feedback). It makes the rules explicit and reduces the human labelling needed.

## 6. Reasoning models: thinking before answering

Chain-of-thought showed that writing out steps helps. The next step was to **train** models to do it.

- **OpenAI o1 (September 2024)** was trained with reinforcement learning to produce a long internal chain of thought before giving its final answer. It did much better on maths competition problems, science questions and coding.
- **DeepSeek-R1 (January 2025)**, from the Chinese lab DeepSeek, reached similar results and released its **weights openly** under a permissive licence, along with a paper describing the method. It showed that a model rewarded only for getting checkable answers right (correct maths results, code that passes tests) learns to reason, re-check and correct itself on its own. Its release briefly shook AI stocks, because it suggested strong models could be built more cheaply than assumed.
- Other labs, including Anthropic and Google, added "thinking" or "extended thinking" modes in the months that followed.

This introduced a new dial: **test-time compute**. Instead of only making models bigger during training, you can let a model spend more tokens thinking when it answers. More thinking usually means better answers on hard problems, at the cost of time and money. For simple questions it is wasted effort.

Model names change fast in this area. Check the daily updates folder for the latest versions.

## 7. Putting it together

How a modern assistant is typically made:

```
Pretraining (Lesson 17) → base model
   → Instruction tuning / SFT → follows instructions
   → RLHF, DPO or Constitutional AI → helpful, honest, safer
   → RL on checkable tasks → reasons step by step
   → Your prompt (+ retrieval, Lesson 19, + tools, Lesson 20) → your app
```

As an engineer you will mostly work at the last step: prompting, sometimes LoRA fine-tuning, and connecting models to data and tools.

---

## Key terms

- **Few-shot prompting**: putting examples in the prompt
- **Chain-of-thought**: having the model write out its reasoning steps
- **System prompt**: a message that sets the model's role and rules
- **SFT / instruction tuning**: fine-tuning on example answers / on many instruction-style tasks
- **LoRA**: training small add-on matrices instead of all weights
- **RLHF**: reinforcement learning guided by a reward model trained on human preferences
- **Reward model**: a model that scores answers the way humans would
- **DPO**: preference training without a reward model or RL loop
- **Constitutional AI / RLAIF**: alignment using written principles and AI feedback
- **Test-time compute**: extra thinking a model does while answering

## Check yourself

1. You want an LLM to always reply in a fixed JSON format for your app. Would you try prompting or fine-tuning first, and why?
2. Why does LoRA need so much less memory than full fine-tuning?
3. Name the three steps of the InstructGPT recipe.
4. What is test-time compute, and when is it not worth paying for?

**Previous:** [Lesson 17](17-how-llms-work-and-the-chatgpt-moment.md) · **Next:** [Lesson 19: Giving models memory: embeddings, vector databases and RAG](19-rag-embeddings-and-vector-databases.md)
