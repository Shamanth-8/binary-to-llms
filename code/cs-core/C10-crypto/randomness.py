"""`random` is for simulations. `secrets` is for keys, tokens and passwords."""
import random
import secrets


def predictable_tokens(seed: int, n: int = 3):
    rng = random.Random(seed)            # Mersenne Twister: fast, NOT secure
    return [rng.getrandbits(64) for _ in range(n)]


def reset_token() -> str:
    return secrets.token_urlsafe(32)     # from the OS's secure generator


if __name__ == "__main__":
    print("same seed, same 'secrets':", predictable_tokens(42) == predictable_tokens(42))
    print("secure token:", reset_token())
