"""Retries over an unreliable network, with and without an idempotency key.

The client sends "pay 100". Sometimes the request is lost, sometimes the reply
is lost (the server DID the work but the client never hears back). The client
retries on timeout. Without an idempotency key, lost replies cause double charges.

Run:  python3 idempotency.py
"""
import random
import uuid


class PaymentServer:
    def __init__(self, use_keys):
        self.use_keys = use_keys
        self.balance_charged = 0
        self.seen = {}                         # idempotency key -> saved response

    def handle(self, amount, key):
        if self.use_keys and key in self.seen:
            return self.seen[key]              # replay the saved answer, do no new work
        self.balance_charged += amount
        response = f"charged {amount}"
        if self.use_keys:
            self.seen[key] = response
        return response


def flaky_call(server, amount, key, rng, p_lose_request=0.2, p_lose_reply=0.2):
    if rng.random() < p_lose_request:
        raise TimeoutError("request lost")
    result = server.handle(amount, key)
    if rng.random() < p_lose_reply:
        raise TimeoutError("reply lost")       # work done, client does not know
    return result


def pay_with_retries(server, amount, rng, max_tries=10):
    key = str(uuid.UUID(int=rng.getrandbits(128)))   # one key per logical payment
    for attempt in range(1, max_tries + 1):
        try:
            return flaky_call(server, amount, key, rng), attempt
        except TimeoutError:
            continue                           # real code would also wait, with backoff and jitter
    raise RuntimeError("gave up")


def simulate(use_keys, payments=1000, seed=7):
    rng = random.Random(seed)
    server = PaymentServer(use_keys)
    for _ in range(payments):
        pay_with_retries(server, 100, rng)
    return server.balance_charged


if __name__ == "__main__":
    want = 1000 * 100
    for use_keys in (False, True):
        got = simulate(use_keys)
        print(f"idempotency keys={use_keys!s:5}: charged {got:,} for {want:,} of real payments "
              f"({got - want:+,} extra)")
