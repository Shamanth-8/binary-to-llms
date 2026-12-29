"""echo_server.py: a TCP echo server, localhost only.

Every byte a client sends comes straight back. Handles one client at a time.
Run:  python3 echo_server.py            (listens on 127.0.0.1:9000)
      python3 echo_server.py 9100       (another port)
Stop with Ctrl+C.
"""
import socket
import sys

HOST = "127.0.0.1"                     # localhost: only this machine can connect
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 9000

# AF_INET = IPv4, SOCK_STREAM = TCP
with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)   # restart without "address in use"
    srv.bind((HOST, PORT))             # claim the address and port
    srv.listen()                       # become a server; the kernel now accepts handshakes
    print(f"echo server on {HOST}:{PORT}", flush=True)
    while True:
        conn, addr = srv.accept()      # wait for a finished three-way handshake
        with conn:
            print(f"client connected from {addr[0]}:{addr[1]}", flush=True)
            while True:
                data = conn.recv(4096) # up to 4096 bytes; b"" means the client closed
                if not data:
                    break
                conn.sendall(data)     # sendall loops until every byte is handed to the kernel
            print("client closed", flush=True)
