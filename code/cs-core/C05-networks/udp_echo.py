"""udp_echo.py: UDP in one file. No connection, no handshake, no guarantee.

Starts a UDP echo server in a background thread on 127.0.0.1:9002, then sends
three datagrams to it and prints the replies.
Run: python3 udp_echo.py
"""
import socket
import threading

ADDR = ("127.0.0.1", 9002)

def server(ready: threading.Event) -> None:
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:   # SOCK_DGRAM = UDP
        s.bind(ADDR)
        ready.set()
        for _ in range(3):
            data, client = s.recvfrom(2048)      # one whole datagram, plus who sent it
            s.sendto(data.upper(), client)       # reply goes straight back to that address

ready = threading.Event()
threading.Thread(target=server, args=(ready,), daemon=True).start()
ready.wait()

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as c:
    c.settimeout(1.0)                            # UDP may lose packets, so never wait forever
    for word in ["one", "two", "three"]:
        c.sendto(word.encode(), ADDR)            # no connect(), no handshake
        reply, _ = c.recvfrom(2048)
        print(f"sent {word!r:8} got {reply.decode()!r}")
