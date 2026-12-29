"""A tiny client for any OpenAI-compatible chat API, using only the standard library.

Default: a FREE local model through Ollama (https://ollama.com):
    ollama pull llama3.2        # small model that supports tool calling
    ollama serve                # usually already running after install
Settings come from environment variables:
    LLM_BASE_URL  default http://localhost:11434/v1   (Ollama's OpenAI-compatible endpoint)
    LLM_MODEL     default llama3.2
    LLM_API_KEY   default "placeholder-key"           (Ollama ignores it)
To use a hosted provider instead, point LLM_BASE_URL at its OpenAI-compatible endpoint and
set your own key. Hosted APIs cost money; nothing in this track needs one.
"""
import json
import os
import urllib.request

BASE_URL = os.getenv("LLM_BASE_URL", "http://localhost:11434/v1").rstrip("/")
MODEL = os.getenv("LLM_MODEL", "llama3.2")
API_KEY = os.getenv("LLM_API_KEY", "placeholder-key")


def chat(messages, tools=None, temperature=0.2):
    """Send messages, get back the assistant message as a dict (may contain tool_calls)."""
    body = {"model": MODEL, "messages": messages, "temperature": temperature}
    if tools:
        body["tools"] = tools
    req = urllib.request.Request(
        f"{BASE_URL}/chat/completions",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {API_KEY}"},
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        return json.load(resp)["choices"][0]["message"]
