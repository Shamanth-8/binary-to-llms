"""Measure retrieval quality: for each test question, is the right file in the top k?
Run after `python rag.py index` (on the guidebook). Prints recall@k.
Add your own questions; 20 to 50 real ones is a good start.
"""
from rag import retrieve

TESTS = [  # (question, file that should be retrieved)
    ("How does cosine similarity compare two embeddings?", "19-rag-embeddings-and-vector-databases.md"),
    ("What problem does the Model Context Protocol solve?", "20-tool-use-and-agents.md"),
    ("What does ACID mean for database transactions?", "11-data-databases-and-sql.md"),
    ("What is the ReAct pattern for agents?", "20-tool-use-and-agents.md"),
    ("How does chunking affect retrieval quality?", "19-rag-embeddings-and-vector-databases.md"),
    ("What caused the AI winters?", "14-classic-ai-and-machine-learning.md"),
]
K = 4
hits = 0
for question, expected in TESTS:
    sources = [h["source"] for h in retrieve(question, k=K)]
    ok = expected in sources
    hits += ok
    print(f"{'PASS' if ok else 'MISS'}  {question}  ->  {sources[0]}")
print(f"\nrecall@{K} = {hits}/{len(TESTS)} = {hits / len(TESTS):.0%}")
