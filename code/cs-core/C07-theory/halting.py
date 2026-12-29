"""The halting problem, as runnable Python.

Suppose someone hands us a function halts(program) that claims to say,
for ANY program, whether it eventually stops. We build a 'troublemaker'
that asks halts about itself and then does the opposite. Whatever halts
answers, it is wrong about the troublemaker.

Programs here are Python generator functions: each `yield` is one step,
so we can run a program for a limited number of steps without hanging.

Run:  python3 halting.py
"""


def run_for(program, budget):
    """Run a program for at most `budget` steps. True if it finished."""
    gen = program()
    for _ in range(budget):
        try:
            next(gen)
        except StopIteration:
            return True
    return False


def make_troublemaker(halts):
    def troublemaker():
        if halts(troublemaker):
            while True:      # halts said "stops", so loop forever
                yield
        else:
            yield            # halts said "runs forever", so stop at once
            return
    return troublemaker


# Some candidate "halting deciders". Every one of them must fail somewhere.
def always_yes(program):
    return True


def always_no(program):
    return False


def try_it_for_a_while(program):
    """Guess by running 1000 steps. Sensible, but still just a guess."""
    return run_for(program, 1000)


def check(candidate):
    """Build the troublemaker for this candidate and see whether the candidate is right."""
    t = make_troublemaker(candidate)
    try:
        claim = candidate(t)
    except RecursionError:
        # The candidate runs t, t asks the candidate about t, which runs t again...
        # It never gives an answer, which is also a failure.
        return "never answers on its own troublemaker (endless recursion)"
    actually = run_for(t, 100_000)
    verdict = "WRONG" if claim != actually else "right"
    return f"claims halts={claim}, troublemaker really finished={actually} -> {verdict}"


if __name__ == "__main__":
    for c in [always_yes, always_no, try_it_for_a_while]:
        print(f"{c.__name__:20} {check(c)}")
