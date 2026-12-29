# CS Core C11: Mathematics for machine learning

**For:** anyone who can call `model.fit()` and wants to know what is happening inside, well enough to debug it and read papers · **Before this:** [Lesson 14](../main-path/14-classic-ai-and-machine-learning.md), [Lesson 15](../main-path/15-deep-learning.md) · **Time to read:** about 60 minutes, plus 2 hours of building

## What you'll learn

- Linear algebra: vectors, dot products, matrices, inverses, eigenvectors, SVD and PCA
- Calculus: derivatives, partial derivatives, the chain rule, gradients, and gradient descent from scratch
- Probability: random variables, the main distributions, Bayes' theorem, expectation, variance and maximum likelihood
- Statistics: sampling, confidence intervals, hypothesis tests and A/B testing
- Information theory: entropy, cross-entropy and KL divergence, and why they are loss functions
- Optimization: convexity, SGD, momentum and Adam

Every idea follows the same pattern: **intuition first, then the formula, then NumPy code.** All code is in [code/cs-core/C11-ml-math/](../../../code/cs-core/C11-ml-math/README.md).

---

## 1. Why ML is mostly maths

Strip away the libraries and every ML model is three things:

| Part | Maths behind it | Example |
|---|---|---|
| **The model**: a function with adjustable numbers (parameters) | Linear algebra | `y = W x + b`, stacked many times |
| **The loss**: one number saying how wrong it is | Probability and information theory | Mean squared error, cross-entropy |
| **Training**: change parameters to lower the loss | Calculus and optimization | Gradient descent, Adam |

Judging whether a model is really better needs **statistics**.

## 2. How this field got here

| Year | Idea | Person |
|---|---|---|
| 1763 | Bayes' theorem (published after his death) | Thomas Bayes, later Pierre-Simon Laplace |
| 1805 to 1809 | Least squares, fitting a line to noisy data | Adrien-Marie Legendre, Carl Friedrich Gauss |
| 1847 | Gradient descent | Augustin-Louis Cauchy |
| 1901, 1933 | Principal component analysis | Karl Pearson, Harold Hotelling |
| 1912 to 1922 | Maximum likelihood | Ronald Fisher |
| 1933 | Hypothesis testing framework | Jerzy Neyman, Egon Pearson |
| 1948 | Information theory and entropy | Claude Shannon |
| 1951 | Stochastic approximation (the root of SGD); KL divergence | Herbert Robbins and Sutton Monro; Solomon Kullback and Richard Leibler |
| 1964 | Momentum ("heavy ball" method) | Boris Polyak |
| 2014 | Adam optimizer | Diederik Kingma, Jimmy Ba |

Most of the maths inside today's language models is over 50 years old. Data, GPUs and software changed (Lesson 15).

## 3. Vectors and the dot product

**Intuition.** A vector is a list of numbers describing one thing: a house as `[area, bedrooms, age]`, a word as a 768-number embedding (Lesson 19). Geometrically it is an arrow from the origin. The **dot product** asks "how much do two arrows point the same way?"

**Formula.**

```
a . b = a1*b1 + a2*b2 + ... + an*bn  =  |a| |b| cos(theta)
|a|   = sqrt(a . a)                              (length, the "norm")
cosine_similarity(a, b) = (a . b) / (|a| |b|)    (1 same way, 0 unrelated, -1 opposite)
```

**Code.**

```python
import numpy as np
a, b = np.array([1.0, 2.0, 3.0]), np.array([4.0, 5.0, 6.0])
print(a @ b)                                           # 32.0
print(a @ b / (np.linalg.norm(a) * np.linalg.norm(b))) # 0.9746
```

A neuron is a dot product plus a bias; semantic search ranks by cosine similarity.

## 4. Matrices and matrix multiplication

**Intuition.** A matrix is a grid of numbers, best seen as a **machine that transforms vectors**: rotating, stretching or squashing them. A dataset is also a matrix: one row per example, one column per feature.

**Formula.** For A (n x k) and B (k x m), the product C = AB is n x m, and

```
C[i][j] = row i of A  .  column j of B  = sum over t of A[i][t] * B[t][j]
```

The inner sizes must match: (n x **k**) times (**k** x m). Most shape errors in PyTorch are this rule broken. Order matters: AB is usually not BA.

**Code.**

```python
def matmul_by_hand(A, B):
    n, k, m = len(A), len(A[0]), len(B[0])
    return [[sum(A[i][t] * B[t][j] for t in range(k)) for j in range(m)] for i in range(n)]

A = np.array([[1.0, 2.0], [3.0, 4.0]]); B = np.array([[5.0, 6.0], [7.0, 8.0]])
print(A @ B)                  # [[19. 22.] [43. 50.]], same as matmul_by_hand
```

A network layer is `X @ W + b`: a whole batch (rows of X) through all neurons (columns of W) in one multiply, which is what GPUs do fast.

## 5. Transpose, identity, inverse and solving equations

**Intuition.** The **transpose** flips a matrix over its diagonal (rows become columns). The **identity** I does nothing, like multiplying by 1. The **inverse** undoes a transformation: if A stretches, A inverse un-stretches. Not every matrix has one: a matrix that squashes 2D down to a line has lost information you can't get back (it is **singular**, determinant 0).

**Formula.**

```
(A^T)[i][j] = A[j][i]          (AB)^T = B^T A^T
A A^-1 = A^-1 A = I            to solve A x = b:  x = A^-1 b
```

**Code.**

```python
print(A.T)                              # [[1. 3.] [2. 4.]]
print(A @ np.linalg.inv(A))             # identity
print(np.linalg.solve(A, [5.0, 6.0]))   # [-4.   4.5]
```

Prefer `np.linalg.solve` to computing the inverse: faster and more stable. Linear regression even has a closed form, the **normal equation** `w = (X^T X)^-1 X^T y`, but big models use gradient descent (section 11).

## 6. Eigenvalues and eigenvectors

**Intuition.** Most vectors change direction when a matrix acts on them. A few special directions only get **stretched or shrunk**. Those are **eigenvectors**, and the stretch factor is the **eigenvalue**. They are the "natural axes" of a transformation.

**Formula.**

```
A v = lambda v        (v not zero; lambda is a number)
```

**Code.**

```python
M = np.array([[2.0, 1.0], [1.0, 2.0]])
vals, vecs = np.linalg.eigh(M)          # eigh: for symmetric matrices
print(vals)                             # [1. 3.]
v = vecs[:, 1]
print(np.allclose(M @ v, 3 * v))        # True: direction [1, 1] is stretched by 3
```

They power PCA (next section) and Google's original PageRank (the ranking is an eigenvector of the link matrix). For symmetric matrices, like covariance matrices, eigenvectors are perpendicular and eigenvalues real.

## 7. SVD and PCA

**Intuition.** The **singular value decomposition** says every matrix, of any shape, is a rotation, then a stretch along the axes, then another rotation. The stretch amounts are the singular values. **PCA** uses this on centred data: find the directions along which the data varies most, and keep only the top few. That compresses 100 features into, say, 10 while keeping most of the information.

**Formula.**

```
X = U S V^T        U, V: orthogonal (rotations); S: diagonal, singular values s1 >= s2 >= ...
PCA:  centre X, take the SVD; rows of V^T are the principal directions
      share of variance explained by direction i = s_i^2 / sum of all s^2
```

**Code.**

```python
def pca(X, k):
    Xc = X - X.mean(axis=0)
    U, S, Vt = np.linalg.svd(Xc, full_matrices=False)
    explained = S**2 / (S**2).sum()
    return Xc @ Vt[:k].T, Vt[:k], explained[:k]

# 3 features, but really one hidden factor t: columns t, 2t + noise, tiny noise
Z, comps, expl = pca(X, 2)
print(expl)            # about [0.999, 0.0005]: one direction holds almost everything
```

Low-rank ideas from SVD also power recommender systems and **LoRA** fine-tuning (Lesson 18).

## 8. Derivatives

**Intuition.** A derivative is the **slope**: if I nudge the input a tiny bit, how much does the output change, and in which direction? Positive slope: going right goes up. Zero slope: a flat spot, possibly a minimum.

**Formula.**

```
f'(x) = limit as h -> 0 of (f(x + h) - f(x)) / h
Rules: (x^n)' = n x^(n-1)    (e^x)' = e^x    (ln x)' = 1/x    (sin x)' = cos x
```

**Code.** You can estimate any derivative numerically, which is also how you test a hand-written gradient:

```python
def numerical_derivative(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)      # central difference, more accurate

print(numerical_derivative(lambda x: x**3, 2.0))   # 12.0, and the rule gives 3 * 2^2 = 12
```

## 9. Partial derivatives and gradients

**Intuition.** A model has millions of parameters. A **partial derivative** asks how the output changes when you nudge **one** parameter and hold the rest still. Stack all the partials into a vector and you get the **gradient**: an arrow pointing in the direction of steepest uphill. Its negative points steepest downhill.

**Formula.** For `f(x, y) = (x - 3)^2 + 2(y + 1)^2`, a bowl with its bottom at (3, -1):

```
df/dx = 2(x - 3)        df/dy = 4(y + 1)
gradient = [df/dx, df/dy]          at (0, 0): [-6, 4]
```

**Code.**

```python
def bowl(p):      x, y = p; return (x - 3)**2 + 2*(y + 1)**2
def bowl_grad(p): x, y = p; return np.array([2*(x - 3), 4*(y + 1)])

print(numerical_gradient(bowl, [0, 0]), bowl_grad([0, 0]))   # [-6. 4.] [-6 4]
```

## 10. The chain rule: the heart of backpropagation

**Intuition.** A neural network is functions inside functions: layer 3 of layer 2 of layer 1. If x changes y, and y changes z, then x changes z by "how much x moves y" times "how much y moves z". Gears: if gear A turns B twice as fast, and B turns C three times as fast, A turns C six times as fast.

**Formula.**

```
if z = f(g(x)), then dz/dx = f'(g(x)) * g'(x)
example: h(x) = sin(x^2)  ->  h'(x) = cos(x^2) * 2x
```

**Code.**

```python
h = lambda x: np.sin(x**2)
print(numerical_derivative(h, 1.3), np.cos(1.3**2) * 2 * 1.3)   # both -0.309196
```

**Backpropagation** is the chain rule applied from the loss backwards through every layer, reusing intermediate results so it costs about one forward pass. PyTorch's `loss.backward()` does it automatically ("autograd").

## 11. Gradient descent from scratch

**Intuition.** On a foggy hill (Lesson 15), feel the slope, step downhill, repeat. The **learning rate** is the step size: too small and you crawl, too big and you overshoot the valley and bounce ever higher.

**Formula.**

```
repeat:  theta  <-  theta - learning_rate * gradient of loss at theta
```

**Code.** First on the bowl, then fitting a real line `y = w x + b` to noisy data by minimizing mean squared error:

```python
def gradient_descent(grad, start, lr=0.1, steps=100):
    p = np.asarray(start, float)
    for _ in range(steps):
        p = p - lr * grad(p)
    return p

print(gradient_descent(bowl_grad, [0.0, 0.0]))        # [ 3. -1.]  the bottom
print(gradient_descent(bowl_grad, [0.0, 0.0], lr=0.6, steps=10))  # y explodes to about 27.9

def fit_line_gd(x, y, lr=0.05, epochs=2000):
    w, b, n = 0.0, 0.0, len(x)
    for _ in range(epochs):
        err = (w * x + b) - y                 # prediction minus truth
        w -= lr * (2 / n) * np.sum(err * x)   # d(MSE)/dw
        b -= lr * (2 / n) * np.sum(err)       # d(MSE)/db
    return w, b
# data made with w = 2.5, b = 1.0 plus noise  ->  fitted about (2.501, 0.979)
```

Scale that loop to billions of parameters and you have deep learning.

## 12. Random variables and distributions

**Intuition.** A **random variable** is a number decided by chance: a coin flip, today's clicks, a height. Its **distribution** says how likely each value is: a probability per value for discrete variables (a **PMF**), a density curve whose area is probability for continuous ones (a **PDF**).

**Formula.**

| Distribution | Models | Formula |
|---|---|---|
| **Bernoulli(p)** | One yes/no trial: click or not, spam or not | P(1) = p, P(0) = 1 - p |
| **Binomial(n, p)** | Number of successes in n independent trials | P(k) = C(n, k) p^k (1 - p)^(n - k) |
| **Normal(mu, sigma)** | Heights, measurement noise, sums of many small effects | pdf(x) = exp(-(x - mu)^2 / (2 sigma^2)) / (sigma sqrt(2 pi)) |

**Code.**

```python
import math
def binomial_pmf(k, n, p): return math.comb(n, k) * p**k * (1 - p)**(n - k)
print(binomial_pmf(3, 10, 0.5))            # 0.1172: exactly 3 heads in 10 fair flips

z = np.random.default_rng(0).normal(size=100_000)
print(np.mean(abs(z) < 1), np.mean(abs(z) < 2))   # about 0.68 and 0.95
```

Memorise it: about 68% within one standard deviation, 95% within two.

## 13. Bayes' theorem, with a worked example

**Intuition.** Bayes tells you how to **update a belief given new evidence**, and stops you confusing "how likely is the evidence if the claim is true" with "how likely is the claim given the evidence".

**Formula.**

```
P(A | B) = P(B | A) * P(A) / P(B)
posterior = likelihood * prior / evidence
```

**Worked example.** A disease affects 1% of people. A test catches 99% of real cases (sensitivity) but also says positive for 5% of healthy people. You test positive. What's the chance you're sick? Most people guess about 99%. Take 10,000 people:

| | Test positive | Test negative | Total |
|---|---|---|---|
| Sick (1%) | 99 | 1 | 100 |
| Healthy (99%) | 495 | 9,405 | 9,900 |

Of the 594 positives, only 99 are sick: **99 / 594 = 16.7%**. The disease is rare, so false alarms from the huge healthy group outnumber true cases.

```python
def bayes_posterior(prior, sensitivity, false_positive_rate):
    p_pos = sensitivity * prior + false_positive_rate * (1 - prior)
    return sensitivity * prior / p_pos

print(bayes_posterior(0.01, 0.99, 0.05))   # 0.1667
```

The same logic runs spam filters (Naive Bayes, Lesson 14) and explains why accuracy misleads on rare-event data.

## 14. Expectation and variance

**Intuition.** The **expectation** (mean) is the long-run average, the balance point of the distribution. The **variance** measures spread: how far values typically land from the mean. Its square root, the **standard deviation**, is in the same units as the data.

**Formula.**

```
E[X]   = sum over values of x * P(x)
Var[X] = E[(X - E[X])^2] = E[X^2] - (E[X])^2
```

**Code.** A fair die:

```python
die, probs = np.arange(1, 7), np.full(6, 1/6)
mean = die @ probs                          # 3.5
var = ((die - mean)**2) @ probs             # 2.9167 (= 35/12)
```

The **bias-variance trade-off** (Lesson 14) uses exactly these words.

## 15. Maximum likelihood: where loss functions come from

**Intuition.** You have data and a model with unknown parameters. **Maximum likelihood estimation (MLE)** picks the parameters that make the observed data **most probable**. Flip a coin 100 times, get 30 heads: the p that makes that most likely is 0.3.

**Formula.** Multiply the probability of each data point, and take the log so products become sums:

```
theta_MLE = argmax over theta of  sum over i of log P(x_i | theta)
Bernoulli: p_MLE = (number of 1s) / n
Normal:    mu_MLE = sample mean,  sigma_MLE = sqrt(mean of (x - mu)^2)
```

**Code.**

```python
heights = np.random.default_rng(0).normal(170, 8, 5000)
print(heights.mean(), heights.std())        # about 170 and 8: MLE recovers the truth
```

The big payoff: **training a model by minimizing a loss is usually MLE in disguise.**

- Assume Gaussian noise around predictions; MLE becomes minimizing **mean squared error**.
- Assume a Bernoulli (or categorical) output; MLE becomes minimizing **cross-entropy** (section 18).

Minimizing "negative log-likelihood" is the same thing, and that's the name you'll see in papers.

## 16. Sampling, the central limit theorem and confidence intervals

**Intuition.** You rarely see the whole population, only a **sample**. Different samples give different averages. The **central limit theorem (CLT)** says the average of a large enough sample is roughly normally distributed **even if the data itself isn't**, and its spread shrinks like 1 / sqrt(n). A **confidence interval** turns one sample into a range that captures the true value most of the time.

**Formula.**

```
standard error of the mean:  SE = s / sqrt(n)        (s = sample standard deviation)
approximate 95% CI:          mean +/- 1.96 * SE
```

**Code.**

```python
rng = np.random.default_rng(42)
skewed = rng.exponential(scale=2.0, size=(10_000, 40))   # very lopsided data, true mean 2
means = skewed.mean(axis=1)
print(means.std(), 2.0 / np.sqrt(40))    # 0.315 vs 0.316: the CLT prediction holds
print(ci_coverage())                     # about 0.92: close to 0.95, a bit low for skewed data at n = 50
```

"95% confidence" means: repeat the experiment many times and about 95% of intervals built this way contain the true mean. The simulation shows the approximation is good but imperfect for lopsided data and small samples.

## 17. Hypothesis tests and A/B testing

**Intuition.** You changed the "Buy" button and conversions went from 4.0% to 5.0%. Real improvement, or luck? A **hypothesis test** assumes the boring explanation (the **null hypothesis**: no difference) and asks how surprising your data would be if it were true. That surprise is the **p-value**. A small p-value (commonly below 0.05) means "unlikely under the null", so you reject it.

**Formula.** Two-proportion z-test:

```
pooled p = (conversions_A + conversions_B) / (n_A + n_B)
SE = sqrt( p (1 - p) (1/n_A + 1/n_B) )
z = (rate_B - rate_A) / SE        p-value = 2 * (1 - Phi(|z|))   (Phi: normal CDF)
```

**Code.**

```python
lift, z, p = two_proportion_z_test(200, 5000, 250, 5000)
print(lift, z, p)        # 0.0100  2.412  0.0159  -> significant at 0.05
```

Rules every data scientist learns, often the hard way:

1. **Fix the sample size before you start.** Stopping the moment p dips under 0.05 ("peeking") produces false wins.
2. A p-value is **not** the probability that B is better. Report the lift with a confidence interval.
3. **Test many things and some "win" by chance**: at 0.05, about 1 in 20 useless changes looks significant.
4. Randomise users properly and check both groups look alike.

## 18. Information theory: entropy, cross-entropy and KL divergence

**Intuition.** Shannon asked: how many yes/no questions do you need, on average, to learn an outcome? A fair coin needs 1; a fair 8-sided die needs 3; a coin that lands heads 90% of the time needs less than 1 on average, because you're rarely surprised. That average surprise is **entropy**. **Cross-entropy** is the average surprise when reality follows p but you **predicted** q. **KL divergence** is the extra surprise caused by using q instead of the truth p.

**Formula** (log base 2 gives bits; natural log gives "nats", used in ML):

```
H(p)        = - sum p(x) log p(x)
H(p, q)     = - sum p(x) log q(x)
KL(p || q)  = sum p(x) log( p(x) / q(x) ) = H(p, q) - H(p)   >= 0, and 0 only when q = p
```

**Code.**

```python
print(entropy([0.5, 0.5]), entropy([0.9, 0.1]), entropy([1/8]*8))   # 1.0  0.469  3.0
p, q = [0.7, 0.2, 0.1], [0.5, 0.3, 0.2]
print(kl_divergence(p, q), kl_divergence(q, p))    # 0.1228 vs 0.1328: not symmetric
```

**Why these are loss functions.** For a classifier, p is the true label (one-hot: all probability on the right class) and q is the model's softmax output. Then H(p) = 0, so cross-entropy equals KL, and it reduces to `-log q(correct class)`: punish the model by how surprised it was by the truth. Its gradient with respect to the logits is beautifully simple, `softmax(z) - one_hot`:

```python
loss, grad = softmax_ce_loss_and_grad([2.0, 1.0, 0.1], true_class=0)
print(loss, grad)        # 0.417  [-0.341  0.2424  0.0986]
```

Every LLM (Lessons 16 and 17) is trained by minimizing exactly this on the next token. KL also appears in RLHF (Lesson 18), keeping the tuned model close to the original.

## 19. Optimization: convexity, SGD, momentum and Adam

**Convexity.** **Intuition:** a convex function is a single bowl, so any downhill path reaches the one global minimum. Linear and logistic regression have convex losses; deep networks don't, yet gradient descent still finds good solutions in practice. **Formula:** f is convex if `f((a + b) / 2) <= (f(a) + f(b)) / 2` for all a, b (the chord lies above the curve).

**SGD.** A gradient over millions of examples per step is slow, so **stochastic gradient descent** uses a small random **mini-batch**: noisy but cheap, and the noise can help escape flat spots.

**Momentum.** In a long narrow valley plain gradient descent zig-zags across the walls. Momentum keeps a running "velocity", like a ball rolling downhill, so consistent directions speed up and the zig-zag cancels:

```
v <- beta * v + gradient          theta <- theta - lr * v           (beta about 0.9)
```

**Adam** keeps a running average of the gradient (m, like momentum) and of the squared gradient (v), and divides one by the square root of the other, giving every parameter its own step size. It is the default optimizer for most deep learning, including transformers (often as the AdamW variant).

```
m <- b1 m + (1 - b1) g          v <- b2 v + (1 - b2) g^2
m_hat = m / (1 - b1^t)          v_hat = v / (1 - b2^t)      (bias correction for early steps)
theta <- theta - lr * m_hat / (sqrt(v_hat) + eps)           (b1 = 0.9, b2 = 0.999)
```

**Code.** All three on the narrow valley `f = 0.5 (x^2 + 50 y^2)`, starting at (10, 1):

```python
def adam(lr=0.3, b1=0.9, b2=0.999, eps=1e-8):
    def step(p, g, s, t):
        s["m"] = b1 * s.get("m", 0.0) + (1 - b1) * g
        s["v"] = b2 * s.get("v", 0.0) + (1 - b2) * g * g
        m_hat, v_hat = s["m"] / (1 - b1**t), s["v"] / (1 - b2**t)
        return p - lr * m_hat / (np.sqrt(v_hat) + eps)
    return step
```

```
$ python3 optimizers.py
SGD       after 100 steps: distance to minimum = 0.28362
Momentum  after 100 steps: distance to minimum = 0.04525
Adam      after 100 steps: distance to minimum = 0.05134
logistic regression accuracy: 0.992
```

The same file trains logistic regression with mini-batch SGD using the section 18 gradient.

## 20. How AI is changing it

- **Autodiff does the calculus.** PyTorch and JAX compute gradients for you. You still need the maths to choose losses, read papers and debug NaNs or models that won't learn.
- **AI assistants** explain derivations and write NumPy, but are sometimes confidently wrong: verify with a gradient check or a small simulation, as this lesson's tests do.
- **AI doing maths.** DeepMind's AlphaTensor (2022) found faster ways to multiply certain matrices, and in 2024 its AlphaProof and AlphaGeometry 2 systems together reached silver-medal standard at the International Mathematical Olympiad.
- **Scale made statistics central.** Evaluating LLMs means sampling, confidence intervals and significance tests on benchmarks; plenty of "new model beats old" claims fall inside the noise.

---

## Build along

All files are in [code/cs-core/C11-ml-math/](../../../code/cs-core/C11-ml-math/README.md). Only NumPy is needed (plus pytest for the tests).

```bash
cd code/cs-core/C11-ml-math
python3 calculus.py             # any of the six files runs alone; see the README
python3 -m pytest -q            # 24 tests
```

## Key terms

- **Vector / norm / dot product / cosine similarity**
- **Matrix / matrix multiply / transpose / identity / inverse / singular**
- **Eigenvector / eigenvalue / SVD / singular value / PCA / explained variance**
- **Derivative / partial derivative / gradient / chain rule / backpropagation / autograd**
- **Learning rate / gradient descent / mini-batch / SGD / momentum / Adam**
- **Random variable / PMF / PDF / Bernoulli / binomial / normal**
- **Prior / likelihood / posterior / expectation / variance**
- **Maximum likelihood / negative log-likelihood**
- **Sample / standard error / central limit theorem / confidence interval**
- **Null hypothesis / p-value / significance level / A/B test / peeking**
- **Entropy / cross-entropy / KL divergence / softmax / logit**

## Check yourself

1. A layer takes a batch X of shape (64, 784) and produces (64, 128). What shape must W be, and what does each entry of the output mean as a dot product?
2. Explain in your own words why the positive test in section 13 means only a 16.7% chance of disease. What would make that number go up?
3. Why is minimizing cross-entropy on a classifier the same as maximum likelihood, and why does it equal `-log q(correct class)` for one-hot labels?
4. Plain gradient descent zig-zags in a narrow valley. How do momentum and Adam each fix that?

## Try this next

1. Add a gradient check to `calculus.py`: for a small 2-layer network written in NumPy, compare your hand-written backpropagation gradients with `numerical_gradient`. They should agree to about 6 decimal places.
2. Run PCA on a real dataset such as scikit-learn's handwritten digits (64 features), plot the first two components coloured by digit, and see how many components keep 90% of the variance.
3. Simulate peeking: run 1,000 fake A/B tests where A and B are identical, check the p-value after every 100 users, and stop at the first p < 0.05. Count how many "wins" you get compared with testing once at the end.

## Go deeper (MTech / PhD level)

- **"Mathematics for Machine Learning"** by Marc Peter Deisenroth, A. Aldo Faisal and Cheng Soon Ong: the full version of this lesson, free online at https://mml-book.github.io/
- **"Convex Optimization"** by Stephen Boyd and Lieven Vandenberghe: the standard reference on optimization theory, free at https://web.stanford.edu/~boyd/cvxbook/
- **"Elements of Information Theory"** by Thomas Cover and Joy Thomas: entropy, KL and coding theory with proofs.
- **"All of Statistics"** by Larry Wasserman: a fast, rigorous tour of probability and statistics for computer scientists.
- **"Adam: A Method for Stochastic Optimization"** by Diederik Kingma and Jimmy Ba: the original paper, https://arxiv.org/abs/1412.6980

**Back to:** [README](../../reference/contents.md)
