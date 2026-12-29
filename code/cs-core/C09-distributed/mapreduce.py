"""MapReduce word count: map, shuffle (group by key), reduce.
The map step runs in parallel worker processes, like machines in a cluster.

Run:  python3 mapreduce.py
"""
from collections import defaultdict
from multiprocessing import Pool


def map_fn(line):
    return [(word.strip(".,!?").lower(), 1) for word in line.split() if word.strip(".,!?")]


def shuffle(mapped):
    groups = defaultdict(list)
    for pairs in mapped:
        for k, v in pairs:
            groups[k].append(v)
    return groups


def reduce_fn(item):
    key, values = item
    return key, sum(values)


def word_count(lines, workers=4):
    with Pool(workers) as pool:
        mapped = pool.map(map_fn, lines)                  # map phase, in parallel
        groups = shuffle(mapped)                          # shuffle phase
        return dict(pool.map(reduce_fn, groups.items()))  # reduce phase, in parallel


if __name__ == "__main__":
    text = ["the cat sat on the mat", "The dog sat too.", "cat and dog, the end!"]
    counts = word_count(text)
    print(sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:5])
