# Lesson M15: Deep learning: neural networks wake up

**Era:** 1943 to about 2016 · **Time to read:** about 35 minutes

## What you'll learn

- What an artificial neuron and a neural network actually compute
- How a network learns: loss, gradients, backpropagation and gradient descent
- Why neural networks failed for decades and then suddenly worked around 2012
- The main network types (CNNs, RNNs, LSTMs) and what each was built for
- Why GPUs, big datasets and open frameworks like PyTorch changed everything

---

## 1. The idea: copy the brain, very loosely

Your brain has about 86 billion neurons. Each one takes signals from others, adds them up, and "fires" if the total is strong enough. In 1943 Warren McCulloch and Walter Pitts wrote down a mathematical version of this. In 1958 Frank Rosenblatt's **perceptron** (Lesson 14) made it learn.

An artificial neuron does three things:

1. Multiply each input by a **weight** (how much that input matters).
2. Add them up, plus a **bias**.
3. Pass the total through an **activation function** that decides how strongly to "fire".

```python
import numpy as np

def neuron(inputs, weights, bias):
    total = np.dot(inputs, weights) + bias
    return max(0.0, total)          # ReLU activation: negative -> 0

print(neuron(np.array([0.5, 0.8]), np.array([0.9, -0.2]), 0.1))   # 0.39
```

That's it. A neuron is a weighted sum followed by a simple bend. All the power comes from stacking millions of them.

## 2. From one neuron to a network

Put neurons side by side and you get a **layer**. Stack layers and you get a **network**:

```
Input layer      Hidden layers           Output layer
(pixels)    ->   (learned features)  ->  ("cat" 0.92, "dog" 0.08)
```

"Deep" learning simply means **many hidden layers**. Early layers learn simple patterns (edges, sounds, letter shapes); later layers combine them into bigger ideas (eyes, words, faces). Nobody programs those features. The network discovers them. That is the big difference from classic ML, where humans hand-designed features (Lesson 14, section 10).

Without the activation "bend", stacking layers would be pointless: many linear steps still add up to one linear step. The non-linearity is what lets a network draw curvy decision boundaries.

## 3. How a network learns

Learning is a loop, repeated millions of times:

1. **Forward pass:** feed an example in, get a prediction out.
2. **Loss:** measure how wrong it was (for example, cross-entropy for classification, mean squared error for numbers).
3. **Backward pass (backpropagation):** use calculus (the chain rule) to work out how much each weight contributed to the error. These amounts are the **gradients**.
4. **Update (gradient descent):** nudge every weight a tiny step in the direction that reduces the loss. The step size is the **learning rate**.

Picture standing on a foggy hillside and wanting to reach the valley. You can't see far, but you can feel which way the ground slopes under your feet. Take a small step downhill, feel again, repeat. That is gradient descent.

Backpropagation was described several times, but the 1986 paper by **David Rumelhart, Geoffrey Hinton and Ronald Williams** made it famous.

Here is the whole loop in PyTorch, the framework you will most likely use at work:

```python
import torch
import torch.nn as nn

model = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 1))
loss_fn = nn.MSELoss()
opt = torch.optim.Adam(model.parameters(), lr=0.01)

X = torch.randn(256, 2)
y = (X[:, :1] * 3 + X[:, 1:] * -2)      # the pattern to learn

for epoch in range(200):
    pred = model(X)                      # 1. forward
    loss = loss_fn(pred, y)              # 2. loss
    opt.zero_grad()
    loss.backward()                      # 3. backprop
    opt.step()                           # 4. update
print(loss.item())                       # close to 0
```

## 4. Why it didn't work for 30 years

Neural networks existed in the 1980s. So why did "deep learning" only take off around 2012? Three things were missing:

| Missing piece | Problem | What fixed it |
|---|---|---|
| **Data** | Networks need huge numbers of examples | The internet, smartphones and labelled datasets like **ImageNet** (2009, over 14 million images) |
| **Compute** | Training meant billions of multiplications | **GPUs**, built for video games, are great at doing many multiplications at once. NVIDIA's **CUDA** (2007) let programmers use them for general maths |
| **Tricks** | Deep networks were unstable; gradients faded to nothing in early layers ("vanishing gradients") | ReLU activations, better weight initialisation, **dropout** (2012), batch normalisation (2015), residual connections (2015) |

Through the 2000s a small group (Geoffrey Hinton, Yann LeCun, Yoshua Bengio and others) kept working on neural nets while most of the field preferred SVMs and random forests. The three later shared the 2018 Turing Award for it.

## 5. The 2012 moment: AlexNet

Every year the **ImageNet challenge** asked programs to label images into 1,000 categories. In 2012 a network called **AlexNet** (Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton) trained on two gaming GPUs cut the top-5 error rate from about 26% to about 15%. The runner-up wasn't close.

Almost overnight, computer vision switched to deep learning. Within a few years:

- **2014:** GANs (Ian Goodfellow), two networks competing to generate realistic images
- **2015:** **ResNet** (Microsoft Research) trained networks over 150 layers deep using residual "shortcut" connections, and its ImageNet error (about 3.6%) beat an often-quoted estimate of human error (about 5%)
- **2016:** DeepMind's **AlphaGo** beat Lee Sedol, one of the world's best Go players, 4 to 1

## 6. The main network shapes

Different data has different structure, so different network shapes were invented.

### Fully connected networks (MLPs)

Every neuron connects to every neuron in the next layer. Good for tabular data and as a building block inside bigger models.

### Convolutional neural networks (CNNs): for images

A CNN slides small filters (say 3×3 pixels) across an image, looking for the same pattern everywhere. One filter might detect vertical edges; deeper filters detect eyes or wheels. Because the same filter is reused across the image, CNNs need far fewer weights than a fully connected network. Yann LeCun's **LeNet** read handwritten cheque digits in the 1990s; AlexNet and ResNet are CNNs.

Used for: photo tagging, medical scans, self-driving perception, face unlock, crop disease detection.

### Recurrent neural networks (RNNs) and LSTMs: for sequences

Text, speech and stock prices come in order. An RNN reads one step at a time and carries a "memory" (hidden state) forward. Plain RNNs forget quickly, so in 1997 Sepp Hochreiter and Jürgen Schmidhuber invented the **LSTM** (long short-term memory), which has gates that decide what to keep and what to forget.

From about 2014 to 2017, LSTMs powered machine translation, speech recognition (Siri, Google voice typing) and phone keyboard predictions.

Their big weakness: they process words **one at a time**, so they are slow to train and still struggle with long-range connections. Fixing that is the story of Lesson 16.

## 7. Words as numbers: word embeddings

Networks only understand numbers. Early text systems used **one-hot** vectors (a giant list of zeros with one 1 for each word), which says nothing about meaning.

In 2013 Google's **word2vec** (Tomas Mikolov and colleagues) learned a short dense vector, say 300 numbers, for each word, from which words appear near each other. Similar words ended up close together, and some relationships became arithmetic:

```
vector("king") - vector("man") + vector("woman")  ≈  vector("queen")
```

Embeddings are still central today: Lesson 19 shows how they power search and RAG.

## 8. The toolbox that made it practical

| Year | Tool | Why it mattered |
|---|---|---|
| 2007 | CUDA | General-purpose GPU programming |
| 2007 | Theano | Early Python deep learning library (University of Montreal) |
| 2015 | **TensorFlow** (Google), **Keras** | Production-grade framework; Keras made it friendly |
| 2016 | **PyTorch** (Meta) | Felt like normal Python; became the favourite of researchers and, later, most of industry |
| 2016 onward | Hugging Face | Started as a chatbot app, became the hub for sharing models (Lesson 23) |

This is also why Python won AI (Lesson 12): the frameworks are C++ and CUDA underneath, with a friendly Python layer on top.

## 9. Where deep learning stood by 2016

- Vision: solved well enough for products (photo search, face unlock).
- Speech: voice assistants became usable.
- Games: AlphaGo.
- Language: translation improved a lot, but models still couldn't hold a real conversation or write a coherent page.

Language was the hard one. The next lesson is about the single idea that cracked it.

---

## Key terms

- **Neuron / weight / bias / activation (ReLU)**
- **Layer / hidden layer / deep network**
- **Loss / gradient / backpropagation / gradient descent / learning rate / epoch**
- **GPU / CUDA**
- **Overfitting / dropout / batch normalisation / residual connection**
- **CNN / filter (convolution)**
- **RNN / LSTM / hidden state**
- **Embedding / word2vec**
- **PyTorch / TensorFlow / Keras**

## Check yourself

1. Write in one sentence what a single artificial neuron computes.
2. What are the four steps of one training iteration?
3. Name the three things that were missing before 2012, and what supplied each.
4. Why is a CNN a better fit for images than a fully connected network, and why is an LSTM slow to train?

**Previous:** [Lesson 14](14-classic-ai-and-machine-learning.md) · **Next:** [Lesson 16: Attention is all you need: transformers and the road to 2022](16-transformers-the-road-to-2022.md)
