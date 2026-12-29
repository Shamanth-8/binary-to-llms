"""CS Core 1, section 4: functions and relations, as Python dicts and sets."""


def is_injective(f):
    """One-to-one: no two inputs share an output."""
    return len(set(f.values())) == len(f)


def is_surjective(f, codomain):
    """Onto: every value in the codomain is hit."""
    return set(f.values()) == set(codomain)


def is_bijective(f, codomain):
    return is_injective(f) and is_surjective(f, codomain)


# A relation on a set S is just a set of pairs (a, b) meaning "a is related to b".
def is_reflexive(rel, s):
    return all((a, a) in rel for a in s)


def is_symmetric(rel):
    return all((b, a) in rel for (a, b) in rel)


def is_transitive(rel):
    return all((a, d) in rel
               for (a, b) in rel for (c, d) in rel if b == c)


def equivalence_classes(s, same):
    """Group items of s using an equivalence test same(a, b)."""
    classes = []
    for x in s:
        for cls in classes:
            if same(cls[0], x):
                cls.append(x)
                break
        else:
            classes.append([x])
    return classes


if __name__ == "__main__":
    roll_to_name = {101: "Asha", 102: "Ravi", 103: "Meera"}
    print("roll numbers -> names injective:", is_injective(roll_to_name))
    grade = {"Asha": "A", "Ravi": "B", "Meera": "A"}
    print("names -> grades injective:", is_injective(grade))
    print("names -> grades onto {A, B, C}:", is_surjective(grade, "ABC"))

    S = range(1, 5)
    le = {(a, b) for a in S for b in S if a <= b}
    print("<= reflexive, symmetric, transitive:",
          is_reflexive(le, S), is_symmetric(le), is_transitive(le))
    print("classes of 0..9 under 'same remainder mod 3':",
          equivalence_classes(range(10), lambda a, b: a % 3 == b % 3))
