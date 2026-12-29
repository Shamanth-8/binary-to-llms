"""echo_client.py: connects to the echo server, sends lines, prints the echoes.

Run:  python3 echo_client.py "hello" "namaskara"      (port 9000)
      python3 echo_client.py --port 9100 "hi"
"""
import socket
import sys

args = sys.argv[1:]
port = 9000
if len(args) >= 2 and args[0] == "--port":
    port, args = int(args[1]), args[2:]
messages = args or ["hello from the client"]

with socket.create_connection(("127.0.0.1", port)) as s:   # does the TCP handshake
    local = s.getsockname()
    print(f"connected: my side is {local[0]}:{local[1]} (an ephemeral port)")
    for msg in messages:
        data = (msg + "\n").encode()
        s.sendall(data)
        # TCP is a byte STREAM, not messages: read until we have all our bytes back
        got = b""
        while len(got) < len(data):
            chunk = s.recv(4096)
            if not chunk:
                raise ConnectionError("server closed early")
            got += chunk
        print("echo:", got.decode().rstrip("\n"))
