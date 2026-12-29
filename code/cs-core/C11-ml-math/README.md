# CS Core 11 code: mathematics for machine learning

Code for [CS Core 11: Mathematics for machine learning](../../../content/books/cs-core/C11-mathematics-for-machine-learning.md).
Everything is written with NumPy only (no SciPy), so each formula is visible in the code.

## Files

| File | What it shows |
|---|---|
| `linear_algebra.py` | Dot product by hand, cosine similarity, matrix multiply by hand vs `@`, transpose, inverse, `solve`, eigenvectors, SVD and PCA |
| `calculus.py` | Numerical derivatives and gradients, the chain rule checked numerically, gradient descent on a bowl (and with too big a learning rate), linear regression by gradient descent |
| `probability.py` | Bernoulli, binomial and normal distributions, the Bayes medical-test example, expectation and variance of a die, maximum likelihood for a coin and a normal |
| `statistics_ab.py` | Central limit theorem on skewed data, 95% confidence intervals and their coverage, a two-proportion z-test for an A/B test |
| `information_theory.py` | Entropy, cross-entropy, KL divergence, a numerically safe softmax, and the softmax cross-entropy gradient |
| `optimizers.py` | A sampled convexity check, SGD vs momentum vs Adam on a narrow valley, logistic regression with mini-batch SGD |
| `test_ml_math.py` | 24 tests covering every file above |

## How to run

```bash
cd code/cs-core/C11-ml-math
pip install numpy pytest          # inside a venv kept outside this folder, if you need one

python3 linear_algebra.py
python3 calculus.py
python3 probability.py
python3 statistics_ab.py
python3 information_theory.py
python3 optimizers.py

python3 -m pytest -q -p no:cacheprovider     # or: python3 test_ml_math.py
```

## What was tested

Tested on 2026-12-27 with Python 3.13 and NumPy 2.5 on Linux. All 24 tests pass, and every script
was run and its output checked against the lesson:

- Hand-written matmul matches NumPy on random 3x4 and 4x2 matrices; (AB)^T = B^T A^T; A A^-1 = I
- Eigenvalues of [[2,1],[1,2]] are 1 and 3 with M v = lambda v; SVD reconstructs the matrix; PCA
  finds the direction [1, 2]/sqrt(5) and explains over 99% of the variance on near-1D data
- Numerical derivatives match the rules (x^3 at 2 gives 12; the chain rule for sin(x^2))
- Gradient descent reaches (3, -1) on the bowl and diverges with learning rate 0.6; the line fit
  recovers w = 2.5 and b = 1.0 within tolerance
- Binomial PMF sums to 1; the normal PDF integrates to 1; Bayes gives 0.1667; a fair die has mean 3.5
  and variance 35/12; MLE recovers a normal's mean and standard deviation
- The A/B example (200/5000 vs 250/5000) gives z about 2.41 and p about 0.016; a 200 vs 205 split
  is not significant; 95% interval coverage on skewed data lands between 0.88 and 0.97 (about 0.92)
- Entropy of a fair coin is 1 bit and of an 8-sided die 3 bits; KL is 0 for identical distributions,
  positive otherwise and not symmetric; H(p, q) = H(p) + KL(p || q); the softmax cross-entropy
  gradient matches a numerical gradient
- Momentum and Adam both end closer to the minimum than plain SGD after 100 steps; logistic
  regression reaches over 97% accuracy (0.992 in the demo)

Random seeds are fixed, so outputs repeat exactly from run to run.
