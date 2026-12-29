---
name: "Search and information retrieval"
floor: data
languages: [java, python, rust, cpp]
books: [C2, M19]
order: 32
---

Finding the right page among billions, in a blink.

## What it is

A search engine prepares in advance. It builds an index, a list of words and the pages they appear on, then ranks the matches by how useful they seem. Newer systems also compare meaning, not only words.

> **Real-life example:** The index at the back of a cookbook takes you to every page that mentions garlic.

## The main ideas

- **Inverted index:** from a word to its pages
- **Ranking:** best answers first
- **TF-IDF:** rare words tell you more
- **Embedding:** meaning as numbers
- **Crawler:** a program that follows links

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Search a folder of files
2. Build an index
3. Rank the results
4. Handle typos
5. Add search by meaning

**Build this first:** A search engine for your own notes.

### Level 2: Confident

- Build an inverted index
- Rank with BM25
- Handle typing mistakes

### Level 3: Advanced

- Measure quality with judged queries
- Combine word and meaning search
- Spread an index over machines

### Level 4: Master's level

- Learning to rank
- Dense retrieval
- Fairness and evaluation of search

**A master's-size project:** Compare BM25, embeddings and a mix of both on a public test collection.

## Learn it, level by level

**1. Beginner.** A search engine answers "which documents match these words?" in milliseconds. It does the slow work in advance: it builds an **inverted index**, a list for every word of the documents that contain it, like the index at the back of a book.

**2. Confident.** Matching is not enough; results must be **ranked**. **TF-IDF** scores a word higher when it appears often in a document (term frequency) but rarely across all documents (inverse document frequency). BM25 is its improved, standard cousin.

**3. Advanced.** Advanced search adds stemming and synonyms, typo tolerance, link and click signals, and **semantic search** with embeddings, which finds documents with the same meaning even when the words differ. Evaluation uses precision, recall and NDCG.

**4. Master's level.** Master's level: learning to rank, approximate nearest-neighbour indexes for vectors, retrieval-augmented generation for LLMs, and large-scale crawling and indexing.

## See it in code

```python
import math, re
from collections import Counter, defaultdict

docs = {1: "cheap flights from bengaluru to delhi",
        2: "bengaluru weather today and this week",
        3: "cheap hotels in delhi near the airport",
        4: "how to book cheap train tickets"}

index = defaultdict(set)                       # word -> documents containing it
tokens = {d: re.findall(r"\w+", text) for d, text in docs.items()}
for d, words in tokens.items():
    for w in words:
        index[w].add(d)

def search(query):
    scores = Counter()
    for w in query.split():
        idf = math.log(len(docs) / len(index[w])) if index[w] else 0
        for d in index[w]:
            scores[d] += tokens[d].count(w) / len(tokens[d]) * idf
    return scores.most_common()

for d, score in search("cheap delhi"):
    print(f"{score:.3f}  {docs[d]}")
```

**What you should see:** Documents with both "cheap" and "delhi" rank first. "cheap" counts for less than "delhi" because it appears in more documents.

```text
0.163  cheap flights from bengaluru to delhi
0.140  cheap hotels in delhi near the airport
0.048  how to book cheap train tickets
```

## Tools you will meet

- Elasticsearch
- Apache Lucene
- Meilisearch
- FAISS

## Where it can lead

- Search engineer
- Relevance engineer
- Back-end developer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The anatomy of a large-scale hypertextual Web search engine](https://doi.org/10.1016/s0169-7552(98)00110-x) (Brin and others, 1998). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [The Probabilistic Relevance Framework: BM25 and Beyond](https://doi.org/10.1561/1500000019) (Robertson and others, 2009). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Introduction to Information Retrieval* (Manning, Raghavan and Schütze, first published 2008). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
