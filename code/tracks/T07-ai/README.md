# Track 7 code: AI engineering (LLM apps and agents)

Code for [Track 7: AI engineering](../../../content/books/tracks/T07-ai-engineering-llm-apps-and-agents.md).

**No paid API is needed.** The LLM parts talk to a free local model through
[Ollama](https://ollama.com)'s OpenAI-compatible endpoint. Without any model running,
every script still works in a reduced mode (`--no-llm`, `--mock`).

## Setup (once)

```bash
cd code/tracks/T07-ai
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install numpy                       # enough to run everything in fallback mode
pip install sentence-transformers       # recommended: real embeddings (large download, pulls in PyTorch)
pip install mcp                         # only for Project 3

# Optional local LLM (free):
#   install Ollama, then:  ollama pull llama3.2
```

Settings (environment variables, all optional): `LLM_BASE_URL` (default
`http://localhost:11434/v1`), `LLM_MODEL` (default `llama3.2`), `LLM_API_KEY`
(default `placeholder-key`, which Ollama ignores). See `llm.py`.

## The projects

| # | Run | What it does |
|---|---|---|
| 1 | `python rag.py index` then `python rag.py ask "What is RAG?"` | RAG over this guidebook's markdown files: chunk, embed, store in numpy, retrieve, answer with citations. Add `--no-llm` to see only the retrieved chunks, `--docs PATH` to index your own notes |
| 1b | `python eval_retrieval.py` | Checks retrieval with a small test set and prints recall@4 |
| 2 | `python agent.py "How many lessons are in Part C, times 3?"` | A hand-written tool-calling agent loop with `search_guide`, `calculator` and `save_note` (asks you before writing). `--mock` runs it with a scripted fake model |
| 3 | `npx @modelcontextprotocol/inspector python mcp_server.py` | A minimal MCP server exposing `search_guide` and a `guide://lessons` resource |

If `sentence-transformers` is not installed, `rag.py` uses a hashed bag-of-words fallback:
it matches words, not meaning. Re-run `python rag.py index` after installing it.

**MCP SDK note:** the Python SDK renamed `FastMCP` to `MCPServer` in version 2.
`mcp_server.py` tries both; check the current SDK docs if it breaks again.

Tested (December 2026): indexing, retrieval, the retrieval eval (6/6 with the fallback embedder), `--mock` agent and calculator with Python 3.13 and
numpy; the MCP server with a real MCP client on both mcp 1.30 and mcp 2.4; the Chroma snippet from the track with chromadb 1.5 (needed `tokenizers<1`). Not tested here:
sentence-transformers embeddings and live answers from Ollama.
