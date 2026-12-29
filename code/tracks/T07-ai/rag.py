"""Project 1: question answering over local markdown files (RAG).

By default it indexes this guidebook itself (the lessons and tracks two folders up).
    python rag.py index                       # chunk + embed + save to .rag_index/
    python rag.py ask "What is RAG?"          # retrieve + answer with the local LLM
    python rag.py ask "What is RAG?" --no-llm # just show the retrieved chunks
    python rag.py index --docs path/to/notes  # index your own folder of .md files

Embeddings: uses sentence-transformers (all-MiniLM-L6-v2) if installed. If not, it falls
back to a simple hashed bag-of-words vector so the code still runs offline. The fallback
matches WORDS, not meaning; install sentence-transformers to see real semantic search.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
GUIDE = HERE.parents[2] if len(HERE.parents) > 2 else HERE   # .../binary-to-llms
INDEX = HERE / ".rag_index"
STOP = set("the a an and or of to in on for is are was were be it this that with as by at from "
           "what how why when which who you your can do does did not but its into has have".split())


# ---------- 1. Load and chunk ----------
def load_chunks(folder: Path, max_chars=1200, overlap=150):
    chunks = []
    for path in sorted(folder.rglob("*.md")):
        if "code" in path.relative_to(folder).parts:      # skip code READMEs
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        # Structure-aware: split on "## " headings so each chunk is one section
        for section in re.split(r"\n(?=## )", text):
            title = section.strip().splitlines()[0][:80] if section.strip() else ""
            start = 0
            while start < len(section):                   # long sections: fixed size + overlap
                piece = section[start:start + max_chars].strip()
                if len(piece) > 80:
                    chunks.append({"source": str(path.relative_to(folder)),
                                   "title": title, "text": piece})
                start += max_chars - overlap
    return chunks


# ---------- 2. Embed ----------
class Embedder:
    def __init__(self):
        try:
            from sentence_transformers import SentenceTransformer
            self.model = SentenceTransformer("all-MiniLM-L6-v2")
            self.kind = "sentence-transformers/all-MiniLM-L6-v2"
        except ImportError:
            self.model = None
            self.kind = "fallback-hashed-bag-of-words"

    def encode(self, texts):
        if self.model is not None:
            return self.model.encode(texts, normalize_embeddings=True)
        vecs = np.zeros((len(texts), 1024), dtype=np.float32)
        for i, t in enumerate(texts):
            for word in re.findall(r"[a-z0-9]+", t.lower()):
                if word in STOP or len(word) < 3:          # skip filler words
                    continue
                h = int(hashlib.md5(word.encode()).hexdigest(), 16)
                vecs[i, h % 1024] += 1.0
        vecs = np.log1p(vecs)                              # damp words that repeat a lot
        norms = np.linalg.norm(vecs, axis=1, keepdims=True)
        return vecs / np.maximum(norms, 1e-9)            # unit length, so dot = cosine


# ---------- 3. Store (a numpy array is a perfectly good vector store for a few thousand chunks) ----------
def build_index(folder: Path):
    chunks = load_chunks(folder)
    emb = Embedder()
    vectors = emb.encode([f"{c['title']}\n{c['text']}" for c in chunks])
    INDEX.mkdir(exist_ok=True)
    np.save(INDEX / "vectors.npy", vectors)
    (INDEX / "chunks.json").write_text(json.dumps({"embedder": emb.kind, "chunks": chunks}))
    print(f"Indexed {len(chunks)} chunks from {folder} using {emb.kind}")


# ---------- 4. Retrieve ----------
def retrieve(question, k=4):
    meta = json.loads((INDEX / "chunks.json").read_text())
    vectors = np.load(INDEX / "vectors.npy")
    emb = Embedder()
    if emb.kind != meta["embedder"]:
        raise SystemExit("Index was built with a different embedder. Run: python rag.py index")
    q = emb.encode([question])[0]
    scores = vectors @ q                                  # cosine similarity for unit vectors
    top = np.argsort(-scores)[:k]
    return [{**meta["chunks"][i], "score": float(scores[i])} for i in top]


# ---------- 5. Generate ----------
def answer(question, use_llm=True):
    hits = retrieve(question)
    context = "\n\n".join(f"[{i}] ({h['source']}) {h['text']}" for i, h in enumerate(hits))
    prompt = ("Answer the question using ONLY the context below. Cite sources like [0]. "
              "If the context does not contain the answer, say you don't know.\n\n"
              f"Context:\n{context}\n\nQuestion: {question}")
    if use_llm:
        try:
            from llm import chat
            return chat([{"role": "user", "content": prompt}])["content"], hits
        except OSError as e:                              # no local model running
            print(f"(LLM not reachable: {e}. Showing retrieved chunks only.)\n")
    return None, hits


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("command", choices=["index", "ask"])
    ap.add_argument("question", nargs="?")
    ap.add_argument("--docs", type=Path, default=GUIDE)
    ap.add_argument("--no-llm", action="store_true")
    a = ap.parse_args()
    if a.command == "index":
        build_index(a.docs)
    else:
        reply, hits = answer(a.question or "What is RAG?", use_llm=not a.no_llm)
        for i, h in enumerate(hits):
            print(f"[{i}] score={h['score']:.2f}  {h['source']}  |  {h['title']}")
        if reply:
            print("\n" + reply)
