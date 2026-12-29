# CS Core 5 code: computer networks (localhost only)

Code for [CS Core 5: Computer networks](../../../content/books/cs-core/C05-computer-networks.md).

**Ground rule:** every server here binds to `127.0.0.1`, so only your own machine can reach it, and
every client connects to `127.0.0.1`. `dns_packet.py` builds and parses DNS bytes in memory and sends
nothing. You need Python 3.10+ and, for the C files, `gcc` and `make` (Linux or macOS).

## Files

| File | What it does | Run |
|---|---|---|
| `echo_server.py` | TCP echo server, port 9000 | `python3 echo_server.py` |
| `echo_client.py` | Sends each argument as a line, prints the echo | `python3 echo_client.py hello namaskara` |
| `echo_server.c` | The same server in C with the raw socket API, port 9001 | `make && ./echo_server` |
| `echo_client.c` | The same client in C | `./echo_client 9001 hello namaskara` |
| `udp_echo.py` | UDP server and client in one file (port 9002): no handshake, no connection | `python3 udp_echo.py` |
| `tiny_http_server.py` | An HTTP/1.1 server from raw sockets on port 8080: `/`, `/api/time`, `/echo`, 404, 405 | `python3 tiny_http_server.py`, then `curl -v http://127.0.0.1:8080/` |
| `subnet.py` | IPv4 subnetting with bit operations, checked against the `ipaddress` module | `python3 subnet.py` or `python3 subnet.py 10.20.30.40/22` |
| `dns_packet.py` | Builds a DNS query byte by byte, hex-dumps it, parses a made-up reply | `python3 dns_packet.py example.com` |
| `Makefile` | Builds the two C programs | `make`, `make clean` |

Each server runs until you press Ctrl+C. Start a server in one terminal and the client in another.
The Python and C versions speak the same protocol, so mix them: `./echo_client 9000 hi` talks to the
Python server.

If curl uses a proxy on your machine, add `--noproxy '*'` so it talks to localhost directly.

## What was tested (27 Dec 2026, Linux cloud VM, Python 3.13, gcc 13.3, curl 8.5)

- Both C files built with no warnings under `-Wall -Wextra`.
- Echo, all four pairings: Python client to Python server, C to C, C client to Python server, Python
  client to C server. Every line came back unchanged; the servers logged each connection with the
  client's ephemeral port (for example 46638 and 60450).
- `udp_echo.py`: three datagrams sent and three upper-cased replies received.
- `tiny_http_server.py` with curl: `GET /` returned 200 with HTML and `Content-Length: 78`,
  `/api/time` returned JSON, `/echo?x=1` showed curl's request headers, `/nope` returned 404, `POST /`
  returned 405. A hand-typed request through `nc` (`printf 'GET / HTTP/1.1\r\nHost: localhost\r\n\r\n' | nc -q1 127.0.0.1 8080`)
  also got a 200.
- `subnet.py`: four worked examples, all matching Python's `ipaddress` module.
- `dns_packet.py`: the 29-byte query for example.com and the 45-byte made-up reply both parsed back correctly.

**Not run here:** `ping`, `traceroute`, `dig` and `tcpdump` were not installed on the test machine
(and capturing packets needs root), so the lesson describes their output rather than showing a
captured run. Try them on your own laptop: `ping -c 3 127.0.0.1`, `dig example.com`,
`sudo tcpdump -i lo -n port 9000` while the echo demo runs.
