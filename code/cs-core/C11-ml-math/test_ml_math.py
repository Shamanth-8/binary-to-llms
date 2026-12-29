"""Run with:  python3 -m pytest -q   or   python3 test_ml_math.py"""
import math
import unittest
import numpy as np

import linear_algebra as la
import calculus as calc
import probability as prob
import statistics_ab as st
import information_theory as it
import optimizers as opt


class TestLinearAlgebra(unittest.TestCase):
    def test_dot_and_cosine(self):
        self.assertEqual(la.dot_by_hand([1, 2, 3], [4, 5, 6]), 32)
        self.assertAlmostEqual(la.cosine_similarity([1, 0], [0, 1]), 0.0)
        self.assertAlmostEqual(la.cosine_similarity([1, 1], [2, 2]), 1.0)

    def test_matmul_matches_numpy(self):
        rng = np.random.default_rng(0)
        A, B = rng.normal(size=(3, 4)), rng.normal(size=(4, 2))
        self.assertTrue(np.allclose(la.matmul_by_hand(A.tolist(), B.tolist()), A @ B))

    def test_transpose_inverse_rules(self):
        rng = np.random.default_rng(1)
        A, B = rng.normal(size=(3, 3)), rng.normal(size=(3, 3))
        self.assertTrue(np.allclose((A @ B).T, B.T @ A.T))
        self.assertTrue(np.allclose(A @ np.linalg.inv(A), np.eye(3)))

    def test_eigen(self):
        M = np.array([[2.0, 1.0], [1.0, 2.0]])
        vals, vecs = np.linalg.eigh(M)
        self.assertTrue(np.allclose(vals, [1.0, 3.0]))
        for i in range(2):
            self.assertTrue(np.allclose(M @ vecs[:, i], vals[i] * vecs[:, i]))

    def test_svd_reconstructs(self):
        X = np.random.default_rng(2).normal(size=(6, 4))
        U, S, Vt = np.linalg.svd(X, full_matrices=False)
        self.assertTrue(np.allclose(U @ np.diag(S) @ Vt, X))

    def test_pca_finds_main_direction(self):
        rng = np.random.default_rng(0)
        t = rng.normal(size=500)
        X = np.column_stack([t, 2 * t]) + 0.01 * rng.normal(size=(500, 2))
        Z, comps, expl = la.pca(X, 1)
        direction = np.abs(comps[0])
        self.assertTrue(np.allclose(direction, np.array([1, 2]) / math.sqrt(5), atol=1e-2))
        self.assertGreater(expl[0], 0.99)


class TestCalculus(unittest.TestCase):
    def test_derivatives(self):
        self.assertAlmostEqual(calc.numerical_derivative(lambda x: x ** 3, 2.0), 12.0, places=5)
        h = lambda x: np.sin(x ** 2)
        self.assertAlmostEqual(calc.numerical_derivative(h, 1.3), np.cos(1.69) * 2.6, places=6)

    def test_gradient(self):
        self.assertTrue(np.allclose(calc.numerical_gradient(calc.bowl, [0.5, 2.0]),
                                    calc.bowl_grad([0.5, 2.0]), atol=1e-6))

    def test_descent_converges_and_diverges(self):
        p, _ = calc.gradient_descent(calc.bowl_grad, [0, 0], lr=0.1, steps=200)
        self.assertTrue(np.allclose(p, [3, -1], atol=1e-6))
        p, _ = calc.gradient_descent(calc.bowl_grad, [0, 0], lr=0.6, steps=30)
        self.assertGreater(abs(p[1]), 100)

    def test_fit_line(self):
        rng = np.random.default_rng(1)
        x = rng.uniform(0, 5, 200)
        y = 2.5 * x + 1.0 + rng.normal(0, 0.1, 200)
        w, b = calc.fit_line_gd(x, y)
        self.assertAlmostEqual(w, 2.5, delta=0.05)
        self.assertAlmostEqual(b, 1.0, delta=0.1)


class TestProbability(unittest.TestCase):
    def test_binomial(self):
        self.assertAlmostEqual(prob.binomial_pmf(3, 10, 0.5), 120 / 1024)
        self.assertAlmostEqual(sum(prob.binomial_pmf(k, 20, 0.3) for k in range(21)), 1.0)

    def test_normal_pdf_integrates_to_one(self):
        x = np.linspace(-10, 10, 20001)
        self.assertAlmostEqual(float(np.sum(prob.normal_pdf(x, 1, 2)) * (x[1] - x[0])), 1.0, places=4)

    def test_bayes(self):
        self.assertAlmostEqual(prob.bayes_posterior(0.01, 0.99, 0.05), 0.0099 / 0.0594)

    def test_die(self):
        die, p = np.arange(1, 7), np.full(6, 1 / 6)
        self.assertAlmostEqual(prob.expectation(die, p), 3.5)
        self.assertAlmostEqual(prob.variance(die, p), 35 / 12)

    def test_mle(self):
        self.assertEqual(prob.mle_bernoulli([1, 0, 1, 1]), 0.75)
        mu, sigma = prob.mle_normal(np.random.default_rng(0).normal(5, 2, 50_000))
        self.assertAlmostEqual(mu, 5, delta=0.05)
        self.assertAlmostEqual(sigma, 2, delta=0.05)


class TestStatistics(unittest.TestCase):
    def test_normal_cdf(self):
        self.assertAlmostEqual(st.normal_cdf(0), 0.5)
        self.assertAlmostEqual(st.normal_cdf(1.96), 0.975, places=3)

    def test_ab(self):
        lift, z, p = st.two_proportion_z_test(200, 5000, 250, 5000)
        self.assertAlmostEqual(lift, 0.01)
        self.assertAlmostEqual(z, 2.412, places=2)
        self.assertLess(p, 0.05)
        _, _, p_same = st.two_proportion_z_test(200, 5000, 205, 5000)
        self.assertGreater(p_same, 0.05)

    def test_ci_coverage_is_near_95(self):
        self.assertTrue(0.88 < st.ci_coverage(trials=1000) < 0.97)


class TestInformationTheory(unittest.TestCase):
    def test_entropy(self):
        self.assertAlmostEqual(it.entropy([0.5, 0.5]), 1.0)
        self.assertAlmostEqual(it.entropy([1 / 8] * 8), 3.0)
        self.assertAlmostEqual(it.entropy([1.0, 0.0]), 0.0)

    def test_kl(self):
        p, q = [0.7, 0.2, 0.1], [0.5, 0.3, 0.2]
        self.assertGreater(it.kl_divergence(p, q), 0)
        self.assertAlmostEqual(it.kl_divergence(p, p), 0.0)
        self.assertNotAlmostEqual(it.kl_divergence(p, q), it.kl_divergence(q, p))
        self.assertAlmostEqual(it.cross_entropy(p, q), it.entropy(p) + it.kl_divergence(p, q))

    def test_softmax_grad_matches_numeric(self):
        z = np.array([2.0, 1.0, 0.1])
        _, g = it.softmax_ce_loss_and_grad(z, 0)
        f = lambda v: it.softmax_ce_loss_and_grad(v, 0)[0]
        self.assertTrue(np.allclose(g, calc.numerical_gradient(f, z), atol=1e-6))
        self.assertAlmostEqual(float(it.softmax(z).sum()), 1.0)
        self.assertTrue(np.all(np.isfinite(it.softmax([1000.0, 0.0]))))


class TestOptimizers(unittest.TestCase):
    def test_convexity_check(self):
        self.assertTrue(opt.is_convex_1d(lambda x: x ** 2))
        self.assertFalse(opt.is_convex_1d(np.sin))

    def test_momentum_and_adam_beat_plain_sgd(self):
        d = {n: np.linalg.norm(opt.run(o, steps=100))
             for n, o in [("sgd", opt.sgd()), ("mom", opt.momentum()), ("adam", opt.adam())]}
        self.assertLess(d["mom"], d["sgd"])
        self.assertLess(d["adam"], d["sgd"])

    def test_logistic_regression(self):
        rng = np.random.default_rng(3)
        X = rng.normal(size=(1000, 2))
        y = (X @ np.array([2.0, -3.0]) + 0.5 > 0).astype(float)
        w, b = opt.logistic_regression_sgd(X, y)
        self.assertGreater(np.mean(((X @ w + b) > 0) == y), 0.97)


if __name__ == "__main__":
    unittest.main()
