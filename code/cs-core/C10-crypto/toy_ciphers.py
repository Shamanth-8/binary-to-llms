"""TEACHING ONLY. Classical ciphers and the one-time pad.
Never use any of this to protect real data."""
import secrets


def caesar(text: str, shift: int) -> str:
    """Shift each letter by `shift` places (Caesar used 3)."""
    out = []
    for ch in text:
        if ch.isalpha():
            base = ord("A") if ch.isupper() else ord("a")
            out.append(chr((ord(ch) - base + shift) % 26 + base))
        else:
            out.append(ch)
    return "".join(out)


def caesar_brute_force(ciphertext: str):
    """Only 26 keys exist, so just try them all."""
    return [(k, caesar(ciphertext, -k)) for k in range(26)]


def xor_bytes(a: bytes, b: bytes) -> bytes:
    return bytes(x ^ y for x, y in zip(a, b))


def otp_encrypt(message: bytes):
    """One-time pad: a truly random key as long as the message, used once."""
    key = secrets.token_bytes(len(message))
    return key, xor_bytes(message, key)


if __name__ == "__main__":
    c = caesar("Attack at dawn", 3)
    print("Caesar:", c)
    for k, guess in caesar_brute_force(c)[:5]:
        print("  try key", k, "->", guess)
    key, ct = otp_encrypt(b"MEET AT NOON")
    print("OTP ciphertext:", ct.hex())
    print("decrypted     :", xor_bytes(ct, key))
    # Why "one-time": reuse the key and XOR of two ciphertexts leaks XOR of plaintexts
    ct2 = xor_bytes(b"SEND MONEY!!", key)
    print("c1 XOR c2 == m1 XOR m2 ?", xor_bytes(ct, ct2) == xor_bytes(b"MEET AT NOON", b"SEND MONEY!!"))
