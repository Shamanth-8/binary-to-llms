"""Why ECB is bad, and what AES-GCM gives you. Uses the real `cryptography` library.
ECB appears here ONLY to show the leak. Never use ECB for real data."""
import os
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.exceptions import InvalidTag


def aes_ecb_encrypt(key: bytes, data: bytes) -> bytes:  # DEMO ONLY
    enc = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    return enc.update(data) + enc.finalize()


def blocks(data: bytes, size: int = 16):
    return [data[i:i + size] for i in range(0, len(data), size)]


def repeated_blocks(ct: bytes) -> int:
    bl = blocks(ct)
    return len(bl) - len(set(bl))


def gcm_encrypt(key: bytes, plaintext: bytes, associated: bytes = b""):
    nonce = os.urandom(12)              # 96-bit nonce, NEVER reuse with the same key
    return nonce, AESGCM(key).encrypt(nonce, plaintext, associated)


def gcm_decrypt(key: bytes, nonce: bytes, ct: bytes, associated: bytes = b"") -> bytes:
    return AESGCM(key).decrypt(nonce, ct, associated)   # raises InvalidTag if tampered


if __name__ == "__main__":
    key = AESGCM.generate_key(bit_length=256)
    msg = b"YELLOW SUBMARINE" * 4 + b"different block!"
    ecb = aes_ecb_encrypt(key, msg)
    for b in blocks(ecb):
        print(b.hex())
    print("ECB repeated ciphertext blocks:", repeated_blocks(ecb))

    nonce, ct = gcm_encrypt(key, msg, b"user=42")
    print("GCM repeated blocks:", repeated_blocks(ct[:-16]), "| tag:", ct[-16:].hex())
    print("decrypts:", gcm_decrypt(key, nonce, ct, b"user=42")[:16])
    tampered = bytearray(ct); tampered[0] ^= 1
    try:
        gcm_decrypt(key, nonce, bytes(tampered), b"user=42")
    except InvalidTag:
        print("Tampering detected: InvalidTag")
