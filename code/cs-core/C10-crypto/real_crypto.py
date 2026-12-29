"""The way to do it for real: well-reviewed library, modern defaults.
Ed25519 signatures, X25519 key exchange + HKDF + AES-GCM, and Fernet."""
import os
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.fernet import Fernet
from cryptography.exceptions import InvalidSignature


def sign_and_verify(message: bytes, tamper: bool = False) -> bool:
    sk = Ed25519PrivateKey.generate()
    sig = sk.sign(message)
    try:
        sk.public_key().verify(sig, message + (b"!" if tamper else b""))
        return True
    except InvalidSignature:
        return False


def derive(shared: bytes) -> bytes:
    return HKDF(algorithm=hashes.SHA256(), length=32, salt=None,
                info=b"binary-to-llms demo v1").derive(shared)


def key_exchange_then_encrypt(message: bytes) -> bytes:
    alice, bob = X25519PrivateKey.generate(), X25519PrivateKey.generate()
    k_alice = derive(alice.exchange(bob.public_key()))
    k_bob = derive(bob.exchange(alice.public_key()))
    assert k_alice == k_bob
    nonce = os.urandom(12)
    ct = AESGCM(k_alice).encrypt(nonce, message, None)
    return AESGCM(k_bob).decrypt(nonce, ct, None)


def fernet_roundtrip(message: bytes) -> bytes:
    f = Fernet(Fernet.generate_key())   # AES-CBC + HMAC, versioned, timestamped
    return f.decrypt(f.encrypt(message))


if __name__ == "__main__":
    print("Ed25519 valid:", sign_and_verify(b"release v1.2.0"))
    print("Ed25519 tampered:", sign_and_verify(b"release v1.2.0", tamper=True))
    print("X25519+HKDF+AES-GCM:", key_exchange_then_encrypt(b"hello Bob"))
    print("Fernet:", fernet_roundtrip(b"api settings"))
