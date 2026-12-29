# Lesson M19: Giving models memory: embeddings, vector databases and RAG

**Era:** 2013 to today · **Time to read:** about 35 minutes

## What you'll learn

- What embeddings are and how they capture meaning as numbers
- How cosine similarity measures "closeness" of meaning
- What vector databases do and which ones you'll meet
- How retrieval-augmented generation (RAG) works, step by step
- How to evaluate a RAG system
- When to use a long context window instead, and what GraphRAG adds

---

## 1. The problem: models don't know your data

An LLM only knows what was in its training data (Lesson 17), up to a cut-off date. It knows nothing about your company's policies, last week's news, or the PDF your professor shared. It also forgets everything between chats. Retraining for every new document is far too slow and expensive.

The fix: **find the relevant text yourself and put it in the prompt.** To find text by meaning rather than exact words, we need embeddings.

## 2. Embeddings: meaning as a list of numbers

An **embedding** is a vector (a list of numbers) that represents a piece of text so that texts with similar meanings get similar vectors.

- **word2vec (Mikolov et al., Google, 2013)** learned a vector for each word by predicting nearby words. It became famous for arithmetic like `king - man + woman ≈ queen`. **GloVe** (Stanford, 2014) was a popular alternative.
- Word vectors have a weakness: "bank" gets one vector whether it means a river bank or HDFC Bank. Transformer models (Lesson 16) fixed this with **contextual** embeddings.
- **Sentence embeddings** represent a whole sentence or paragraph as one vector. **Sentence-BERT** (2019) made this practical, and the `sentence-transformers` library made it easy. Today most AI providers also offer embedding models through an API.

```python
# pip install sentence-transformers
from sentence_transformers import SentenceTransformer
model = SentenceTransformer("all-MiniLM-L6-v2")      # small, free, 384 numbers per text
vecs = model.encode(["How do I reset my password?",
                     "I forgot my login details",
                     "Best biryani in Bangalore"])
print(vecs.shape)    # (3, 384)
```

The first two sentences share almost no words but will get close vectors. The third will be far away.

## 3. Cosine similarity

To compare two embeddings we usually use **cosine similarity**: the cosine of the angle between the vectors. It ranges from 1 (same direction, same meaning) through 0 (unrelated) to -1 (opposite).

```python
import numpy as np

def cosine(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

password = np.array([0.9, 0.1, 0.0])     # toy 3-number embeddings
login    = np.array([0.8, 0.2, 0.1])
biryani  = np.array([0.0, 0.1, 0.95])

print(round(cosine(password, login), 2))    # about 0.98, very similar
print(round(cosine(password, biryani), 2))  # about 0.01, unrelated
```

Real embeddings have hundreds or thousands of numbers, but the maths is exactly this.

## 4. Vector databases

If you have a million chunks of text, comparing your question against every one is slow. A **vector database** stores embeddings and finds the nearest ones quickly using **approximate nearest neighbour (ANN)** indexes such as **HNSW** (a layered graph you can hop through) or **IVF** (group vectors into clusters, search only the closest clusters). "Approximate" means it may occasionally miss the exact best match in exchange for huge speed-ups.

| Tool | What it is |
|---|---|
| **FAISS** (Facebook AI Research, 2017) | A library, not a server. Very fast; great for experiments and embedding inside apps |
| **Chroma** | Lightweight open-source vector store, popular for prototypes |
| **Pinecone** | Fully managed cloud vector database |
| **Weaviate**, **Qdrant**, **Milvus** | Open-source vector databases you can self-host or use as a cloud service |
| **pgvector** | An extension that adds vector columns and search to PostgreSQL (Lesson 11) |

For a student project or a small company, pgvector or Chroma is usually enough. If you already use PostgreSQL, pgvector keeps everything in one database, with normal SQL filters next to vector search.

## 5. RAG: retrieval-augmented generation

**RAG** was named in a 2020 paper by Lewis et al. (Facebook AI Research with University College London and New York University). The idea: before the model answers, **retrieve** relevant documents and **augment** the prompt with them, so the model **generates** an answer grounded in that text.

A RAG system has two phases.

**Indexing (done once, and again when documents change):**

1. **Load** documents (PDFs, web pages, tickets, database rows)
2. **Chunk** them into pieces
3. **Embed** each chunk
4. **Store** vectors plus the original text and metadata (source, page, date)

**Answering (every question):**

1. **Embed** the user's question
2. **Retrieve** the top-k most similar chunks (often k = 3 to 10)
3. Optionally **rerank** them with a more accurate model
4. **Build a prompt** with the chunks and the question
5. **Generate** the answer, ideally citing the sources

```python
# Minimal RAG pipeline (pseudocode; swap in any embedding model, vector DB and LLM)
chunks = chunk(load_pdfs("policies/"), size=500, overlap=50)
db.add(texts=chunks, vectors=embed(chunks))

def answer(question):
    hits = db.search(embed(question), top_k=5)
    context = "\n\n".join(f"[{i}] {h.text} (source: {h.source})" for i, h in enumerate(hits))
    prompt = f"""Answer using only the context below. Cite sources like [0].
If the answer is not in the context, say you don't know.

Context:
{context}

Question: {question}"""
    return llm(prompt)
```

That "say you don't know" line matters: it is one of the simplest ways to reduce hallucination.

## 6. Chunking: the unglamorous part that decides quality

How you split documents often matters more than which database you pick.

- **Fixed size with overlap**: for example 500 tokens per chunk with 50 tokens overlap so sentences aren't cut off without context. Simple and a good default.
- **Structure-aware**: split on headings, sections, paragraphs or functions in code. Keeps related ideas together.
- **Too small** and a chunk loses context ("it increased by 12%": what did?). **Too big** and the useful sentence is buried, and you waste tokens.
- Store **metadata** (title, section, date, access rights) so you can filter, cite and respect who may see what.

Two common upgrades: **hybrid search** combines vector search with old-fashioned keyword search (BM25), which helps with exact names, codes and IDs; and a **reranker** re-scores the top results for better precision.

## 7. Evaluating RAG

"It looks right" is not an evaluation. Build a small test set of real questions with known answers and sources, then measure two things separately:

| Part | Question to ask | Example metrics |
|---|---|---|
| **Retrieval** | Did we fetch the right chunks? | Recall@k (was the right chunk in the top k?), MRR (how high was it ranked?) |
| **Generation** | Is the answer correct and backed by the chunks? | Faithfulness (no claims beyond the context), answer relevance, correctness |

Generation quality is often scored by another LLM acting as a judge, spot-checked by humans. Open-source tools such as **RAGAS** package these metrics. When an answer is wrong, check retrieval first: most RAG failures are "the right text never reached the model".

## 8. Long context vs RAG

By 2024 some models accepted hundreds of thousands to around a million tokens. So why not paste everything in?

| | Long context | RAG |
|---|---|---|
| Setup | None, just paste | Needs chunking, embeddings, a database |
| Cost and speed | Pay for every token on every call; slower | Only a few relevant chunks per call |
| Data size | Limited by the window | Scales to millions of documents |
| Quality | Models can miss details buried in the middle of long inputs (shown in a 2023 study, "Lost in the Middle") | Depends on retrieval finding the right chunks |
| Freshness and access control | Re-send every time | Update the index; filter by user permissions |

Rule of thumb: a few documents that fit comfortably, paste them in. A large or growing collection, use RAG. Many real systems do both: retrieve generously, then let a long-context model read it all.

## 9. GraphRAG

Plain RAG is good at "find the paragraph that answers this". It struggles with questions about a whole collection, like "What are the main themes across these 500 reports?" or "How are these companies connected?"

**GraphRAG** (Microsoft Research, 2024) uses an LLM to extract entities and relationships from documents into a **knowledge graph**, groups related entities into communities, and writes summaries of each. Questions can then be answered from the graph and summaries, not only from isolated chunks. It costs more to build but handles big-picture and multi-hop questions better.

---

## Key terms

- **Embedding**: a vector that represents meaning
- **Cosine similarity**: closeness of two vectors by angle, from -1 to 1
- **Vector database**: stores embeddings and finds nearest neighbours fast
- **ANN / HNSW**: approximate nearest-neighbour search / a popular graph-based index
- **Chunking**: splitting documents into retrievable pieces
- **RAG**: retrieve relevant text, add it to the prompt, then generate
- **Hybrid search / reranker**: keyword plus vector search / a model that re-scores results
- **Faithfulness**: whether an answer sticks to its retrieved sources
- **GraphRAG**: RAG over a knowledge graph built from the documents

## Check yourself

1. Why can "I forgot my login details" match "How do I reset my password?" even with no shared words?
2. List the steps of indexing and of answering in a RAG system.
3. Your RAG bot gives a wrong answer. What should you check first, and how?
4. When would you skip RAG and just use a long context window?

**Previous:** [Lesson 18](18-prompting-fine-tuning-and-rlhf.md) · **Next:** [Lesson 20: From chatbots to agents: tool use and AI agents](20-tool-use-and-agents.md)
