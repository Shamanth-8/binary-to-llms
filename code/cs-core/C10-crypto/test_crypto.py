"""Run with:  python3 -m pytest -q   or   python3 test_crypto.py"""
import unittest
from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

import toy_ciphers as tc
import block_modes as bm
import hashing_and_mac as hm
import toy_rsa as rsa
import toy_dh_and_ecc as dh
import real_crypto as rc
import mini_pki as pki
import randomness as rnd


class TestToyCiphers(unittest.TestCase):
    def test_caesar_roundtrip(self):
        self.assertEqual(tc.caesar("Attack at dawn", 3), "Dwwdfn dw gdzq")
        self.assertEqual(tc.caesar(tc.caesar("Hello, World", 7), -7), "Hello, World")

    def test_brute_force_finds_plaintext(self):
        self.assertIn((3, "Attack at dawn"), tc.caesar_brute_force("Dwwdfn dw gdzq"))

    def test_otp_and_key_reuse_leak(self):
        key, ct = tc.otp_encrypt(b"MEET AT NOON")
        self.assertEqual(tc.xor_bytes(ct, key), b"MEET AT NOON")
        ct2 = tc.xor_bytes(b"SEND MONEY!!", key)
        self.assertEqual(tc.xor_bytes(ct, ct2), tc.xor_bytes(b"MEET AT NOON", b"SEND MONEY!!"))


class TestBlockModes(unittest.TestCase):
    def test_ecb_leaks_repeats(self):
        key = AESGCM.generate_key(bit_length=128)
        self.assertEqual(bm.repeated_blocks(bm.aes_ecb_encrypt(key, b"A" * 16 * 4)), 3)

    def test_gcm_roundtrip_and_tamper(self):
        key = AESGCM.generate_key(bit_length=256)
        nonce, ct = bm.gcm_encrypt(key, b"secret", b"hdr")
        self.assertEqual(bm.gcm_decrypt(key, nonce, ct, b"hdr"), b"secret")
        bad = bytearray(ct); bad[0] ^= 1
        with self.assertRaises(InvalidTag):
            bm.gcm_decrypt(key, nonce, bytes(bad), b"hdr")
        with self.assertRaises(InvalidTag):
            bm.gcm_decrypt(key, nonce, ct, b"other header")


class TestHashing(unittest.TestCase):
    def test_known_sha256(self):
        self.assertEqual(hm.sha256_hex(b"abc"),
                         "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad")

    def test_avalanche(self):
        d = hm.bit_difference(hm.sha256_hex(b"hello world"), hm.sha256_hex(b"hello worle"))
        self.assertTrue(80 < d < 176)    # about half of 256 bits

    def test_hmac(self):
        tag = hm.make_tag(b"k" * 32, b"msg")
        self.assertTrue(hm.check_tag(b"k" * 32, b"msg", tag))
        self.assertFalse(hm.check_tag(b"k" * 32, b"msh", tag))
        self.assertFalse(hm.check_tag(b"j" * 32, b"msg", tag))

    def test_password_hash(self):
        s1, s2 = hm.hash_password("pw", n=2**10), hm.hash_password("pw", n=2**10)
        self.assertNotEqual(s1, s2)                       # different salts
        self.assertTrue(hm.verify_password("pw", s1))
        self.assertFalse(hm.verify_password("pW", s1))


class TestRSA(unittest.TestCase):
    def test_textbook_numbers(self):
        pub, priv = rsa.make_keys(61, 53, 17)
        self.assertEqual(pub, (3233, 17))
        self.assertEqual(priv, (3233, 2753))
        self.assertEqual(rsa.encrypt(pub, 65), 2790)
        self.assertEqual(rsa.decrypt(priv, 2790), 65)

    def test_all_messages_roundtrip(self):
        pub, priv = rsa.make_keys(61, 53, 17)
        for m in range(3233):
            self.assertEqual(rsa.decrypt(priv, rsa.encrypt(pub, m)), m)

    def test_signature_and_factoring(self):
        pub, priv = rsa.make_keys(61, 53, 17)
        s = rsa.sign(priv, 123)
        self.assertTrue(rsa.verify(pub, 123, s))
        self.assertFalse(rsa.verify(pub, 124, s))
        self.assertEqual(rsa.crack_by_factoring(pub), priv)


class TestDHandECC(unittest.TestCase):
    def test_dh(self):
        A, B, s1, s2 = dh.dh_demo()
        self.assertEqual((A, B, s1, s2), (8, 19, 2, 2))

    def test_curve(self):
        self.assertTrue(dh.on_curve(dh.G))
        self.assertEqual(dh.group_order(dh.G), 19)
        for k in range(1, 19):
            self.assertTrue(dh.on_curve(dh.scalar_mult(k, dh.G)))
        self.assertIsNone(dh.scalar_mult(19, dh.G))
        self.assertEqual(dh.scalar_mult(2, dh.G), (6, 3))

    def test_ecdh_agrees(self):
        for a in range(1, 19):
            for b in range(1, 19):
                self.assertEqual(dh.scalar_mult(a, dh.scalar_mult(b, dh.G)),
                                 dh.scalar_mult(b, dh.scalar_mult(a, dh.G)))


class TestRealCrypto(unittest.TestCase):
    def test_ed25519(self):
        self.assertTrue(rc.sign_and_verify(b"x"))
        self.assertFalse(rc.sign_and_verify(b"x", tamper=True))

    def test_x25519_and_fernet(self):
        self.assertEqual(rc.key_exchange_then_encrypt(b"hi"), b"hi")
        self.assertEqual(rc.fernet_roundtrip(b"hi"), b"hi")


class TestPKI(unittest.TestCase):
    def test_chain(self):
        ca, srv = pki.build_chain("shop.example")
        self.assertTrue(pki.check(ca, srv, "shop.example"))
        self.assertFalse(pki.check(ca, srv, "evil.example"))
        other, _ = pki.build_chain("shop.example")
        self.assertFalse(pki.check(other, srv, "shop.example"))


class TestRandomness(unittest.TestCase):
    def test_seeded_random_is_predictable(self):
        self.assertEqual(rnd.predictable_tokens(7), rnd.predictable_tokens(7))

    def test_secrets_tokens_differ(self):
        self.assertNotEqual(rnd.reset_token(), rnd.reset_token())
        self.assertGreaterEqual(len(rnd.reset_token()), 43)


if __name__ == "__main__":
    unittest.main()
