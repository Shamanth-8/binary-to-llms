"""tiny_http_server.py: an HTTP/1.1 server from raw sockets, no frameworks.

Serves three paths on http://127.0.0.1:8080
   /            a small HTML page
   /api/time    JSON with the server time
   /echo?x=1    shows the request it received
anything else gets a 404. Handles one request per connection (Connection: close).
Run:  python3 tiny_http_server.py        then in another terminal:
      curl -v http://127.0.0.1:8080/
      curl http://127.0.0.1:8080/api/time
Stop with Ctrl+C.
"""
import json
import socket
import sys
import time

HOST, PORT = "127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8080

def read_request(conn: socket.socket) -> bytes:
    """Read until the blank line that ends the headers (\\r\\n\\r\\n)."""
    data = b""
    while b"\r\n\r\n" not in data:
        chunk = conn.recv(4096)
        if not chunk:
            break
        data += chunk
        if len(data) > 65536:                  # refuse silly-large headers
            break
    return data

def response(status: str, body: bytes, content_type: str) -> bytes:
    headers = [
        f"HTTP/1.1 {status}",
        f"Content-Type: {content_type}",
        f"Content-Length: {len(body)}",        # tells the client where the body ends
        "Connection: close",
        "Server: tiny-http/0.1",
    ]
    return ("\r\n".join(headers) + "\r\n\r\n").encode() + body

def handle(raw: bytes) -> bytes:
    try:
        head = raw.split(b"\r\n\r\n", 1)[0].decode("iso-8859-1")
        request_line, *header_lines = head.split("\r\n")
        method, target, version = request_line.split(" ")
    except ValueError:
        return response("400 Bad Request", b"bad request\n", "text/plain")
    headers = dict(line.split(": ", 1) for line in header_lines if ": " in line)
    path = target.split("?", 1)[0]
    if method != "GET":
        return response("405 Method Not Allowed", b"only GET here\n", "text/plain")
    if path == "/":
        body = b"<!doctype html><h1>Hello from raw sockets</h1><p>No framework was harmed.</p>\n"
        return response("200 OK", body, "text/html; charset=utf-8")
    if path == "/api/time":
        body = json.dumps({"unix_time": int(time.time())}).encode() + b"\n"
        return response("200 OK", body, "application/json")
    if path == "/echo":
        info = {"method": method, "target": target, "version": version, "headers": headers}
        return response("200 OK", json.dumps(info, indent=2).encode() + b"\n", "application/json")
    return response("404 Not Found", b"not found\n", "text/plain")

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind((HOST, PORT))
    srv.listen()
    print(f"serving on http://{HOST}:{PORT}", flush=True)
    while True:
        conn, addr = srv.accept()
        with conn:
            raw = read_request(conn)
            reply = handle(raw)
            first = raw.split(b"\r\n", 1)[0].decode("iso-8859-1", "replace")
            print(f"{addr[0]} {first!r} -> {reply.split(b' ', 2)[1].decode()}", flush=True)
            conn.sendall(reply)
