"""Project 3: a minimal MCP server that lets any MCP-capable AI app search this guidebook.

Uses the official MCP Python SDK (pip install mcp). The SDK changes often:
in version 1.x the class is FastMCP, in 2.x it was renamed MCPServer. This file tries both.
CHECK THE CURRENT SDK DOCS (github.com/modelcontextprotocol/python-sdk) if an import fails.

Test it with the MCP Inspector:   npx @modelcontextprotocol/inspector python mcp_server.py
Or add it to an MCP client's config as a stdio server running:  python /full/path/mcp_server.py
Needs the RAG index from Project 1 (python rag.py index).
"""
try:
    from mcp.server.mcpserver import MCPServer as Server     # mcp 2.x
except ImportError:
    from mcp.server.fastmcp import FastMCP as Server         # mcp 1.x

from rag import GUIDE, retrieve

mcp = Server("binary-to-llms-guide")


@mcp.tool()
def search_guide(query: str, k: int = 3) -> str:
    """Search the 'From binary to LLMs' guidebook and return the most relevant passages."""
    hits = retrieve(query, k=min(k, 8))
    return "\n\n---\n\n".join(f"Source: {h['source']}\n{h['text']}" for h in hits)


@mcp.resource("guide://lessons")
def list_lessons() -> str:
    """The list of lesson files in the guidebook."""
    return "\n".join(sorted(p.name for p in GUIDE.glob("[0-9][0-9]-*.md")))


if __name__ == "__main__":
    mcp.run()          # stdio transport by default: the client starts this script and talks over stdin/stdout
