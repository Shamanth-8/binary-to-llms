"""CS Core 3, section 10: amortized analysis of a doubling array."""


def append_costs(n, growth=2.0):
    """Simulate n appends. Cost = 1 per write plus 1 per element copied on resize."""
    cap, size, total = 1, 0, 0
    for _ in range(n):
        if size == cap:
            total += size                       # copy everything to the new block
            cap = max(cap + 1, int(cap * growth))
        total += 1                              # the write itself
        size += 1
    return total


def append_costs_plus_one(n):
    """Grow by just one slot each time: every append copies everything."""
    total = 0
    for size in range(n):
        total += size + 1
    return total


if __name__ == "__main__":
    for n in [1_000, 10_000, 100_000]:
        d = append_costs(n)
        p = append_costs_plus_one(n)
        print(f"n={n:>7}: doubling {d:>11} total ({d / n:.2f} per append), "
              f"grow-by-one {p:>12} total ({p / n:.0f} per append)")
