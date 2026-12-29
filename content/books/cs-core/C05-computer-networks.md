# CS Core C5: Computer networks

**For:** anyone who has called an API or deployed a web app and wants to know what happens between "send" and "200 OK" · **Before this:** [Lesson 10](../main-path/10-the-internet-and-the-web.md) · **Time to read:** about 65 minutes, plus an hour of building

## What you'll learn

- The **OSI** and **TCP/IP** layer models
- **Ethernet**, **MAC** addresses and **ARP**
- **IP addressing** and **subnetting** with worked examples, and **routing**
- **DNS** step by step, down to the bytes
- **TCP** (handshake, reliability, flow and congestion control) versus **UDP**, and **ports** and **sockets**
- **HTTP/1.1 vs 2 vs 3**, **QUIC**, and the **TLS** handshake
- **NAT**, **load balancers** and **CDNs**, and the everyday tools
- Build along: TCP echo servers and clients in Python and C, a UDP demo, and an HTTP server from raw sockets

---

## 1. How this field got here

| Year | Milestone |
|---|---|
| 1969 | **ARPANET** links its first four sites |
| 1973 | **Ethernet** invented at Xerox PARC (Robert Metcalfe and colleagues) |
| 1974 | Vint Cerf and Bob Kahn publish the design that became **TCP/IP** |
| 1983 | ARPANET switches to TCP/IP on 1 January; **DNS** designed by Paul Mockapetris |
| 1984 | ISO publishes the **OSI** model |
| 1989 to 1991 | Tim Berners-Lee creates the **Web** at CERN |
| 1993 to 1994 | CIDR addressing, and **NAT** as a stopgap for the IPv4 shortage |
| 1997 | **HTTP/1.1** |
| 1998 | **IPv6** standardised |
| 2015 | **HTTP/2** |
| 2018 | **TLS 1.3** |
| 2021 to 2022 | **QUIC** and **HTTP/3** |

The design idea has held since the 1970s: a simple network that just moves packets, with the intelligence (reliability, encryption, applications) in the computers at the edges.

## 2. Layers

Sending a photo across the world involves signals, local delivery, global addressing, reliability and meaning. Each is a separate problem, so networks are built in **layers**. Each layer adds its own **header** in front of the data (**encapsulation**).

| OSI layer | TCP/IP layer | Job | Examples | Data unit |
|---|---|---|---|---|
| 7 Application, 6 Presentation, 5 Session | Application | meaning, encoding, encryption | HTTP, DNS, SSH, TLS | message |
| 4 Transport | Transport | process to process delivery | **TCP**, **UDP**, QUIC | segment / datagram |
| 3 Network | Internet | host to host across networks | **IP**, ICMP | packet |
| 2 Data link, 1 Physical | Link | one local network; bits as signals | **Ethernet**, Wi-Fi, fibre | frame |

OSI's 7 layers are the vocabulary ("a layer 7 load balancer"); TCP/IP's 4 match what runs. A web request is nested envelopes:

```
[ Ethernet header | IP header | TCP header | "GET / HTTP/1.1 ..." | Ethernet trailer ]
   who on this LAN   which host   which program   what you want
```

Routers open only the Ethernet and IP envelopes; only the destination opens TCP and HTTP.

## 3. Ethernet, MAC addresses and ARP

On one local network, devices exchange **frames**. Every network card has a 48-bit **MAC address** like `3c:22:fb:9a:10:4e` (the first half identifies the maker).

| Frame field | Size | Purpose |
|---|---|---|
| Destination MAC | 6 bytes | receiver (`ff:ff:ff:ff:ff:ff` = everyone, a **broadcast**) |
| Source MAC | 6 bytes | sender |
| EtherType | 2 bytes | what's inside: 0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP |
| Payload | 46 to 1500 bytes | the IP packet; 1500 is the **MTU** |
| Frame check sequence | 4 bytes | CRC to detect corrupted bits |

A **switch** learns which MAC is on which port and forwards frames only where needed. MAC addresses never cross the internet; IP does that.

To send to the router at `192.168.1.1`, your laptop needs its MAC. **ARP** broadcasts "Who has 192.168.1.1? Tell 192.168.1.130", the router replies with its MAC, and the answer is cached for a few minutes (`ip neigh` on Linux). ARP has no authentication, so a malicious device can answer for someone else (**ARP spoofing**), one reason sensitive traffic should use TLS. IPv6 uses Neighbor Discovery instead.

## 4. IP addresses and subnetting

An **IPv4 address** is 32 bits written as four decimal bytes: `192.168.1.130`. It has a **network** part and a **host** part, split by the **prefix length** in **CIDR** notation (`/24` = first 24 bits are network), or equivalently a **subnet mask**:

```
/24  mask 255.255.255.0    11111111 11111111 11111111 00000000
/26  mask 255.255.255.192  11111111 11111111 11111111 11000000
```

- **Network address** = address AND mask
- **Broadcast address** = network address with all host bits set to 1
- **Usable hosts** = 2^(host bits) minus 2 (network and broadcast are reserved)

**Example 1: 192.168.1.130/24.** 8 host bits. Network 192.168.1.0, broadcast 192.168.1.255, hosts .1 to .254: **254** usable. A typical home network.

**Example 2: 192.168.1.130/26.** 6 host bits. Last byte 130 = `10000010`, mask byte 192 = `11000000`, AND = `10000000` = 128. Network **192.168.1.128**; set the 6 host bits: `10111111` = 191, broadcast **192.168.1.191**; hosts .129 to .190: **62** usable. A /24 splits into four /26s starting at .0, .64, .128 and .192, one per college lab, say.

**Example 3: 10.20.30.40/22.** Mask 255.255.252.0, so the split falls inside the third byte: 30 = `00011110` AND 252 = `11111100` gives `00011100` = 28. Network **10.20.28.0**, broadcast **10.20.31.255**, 2^10 minus 2 = **1022** hosts.

`subnet.py` does exactly this with bit operators and checks against Python's `ipaddress` module:

```python
mask = (0xFFFFFFFF << (32 - prefix)) & 0xFFFFFFFF   # prefix ones, then zeros
network = to_int(ip) & mask                         # keep the network bits
broadcast = network | (~mask & 0xFFFFFFFF)          # set all host bits to 1
```

| Special range | Meaning |
|---|---|
| `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` | **private**: inside homes, offices and clouds, never routed publicly |
| `127.0.0.0/8` | **loopback**: `127.0.0.1` is "this machine" (all our code uses it) |
| `169.254.0.0/16` | link-local: self-assigned when no address is available |

IPv4 has only about 4.3 billion addresses. **IPv6** uses 128 bits written in hex (`2001:db8::1`), enough never to run out; many Indian mobile networks give phones IPv6 addresses today. Devices usually get their address, router and DNS server from **DHCP**.

## 5. Routing

Your computer asks one question: is the destination on my subnet? If yes, deliver directly; if no, send it to the **default gateway** (your router). Every router has a **routing table** and picks the **longest prefix match**:

| Destination | Next hop |
|---|---|
| 10.20.0.0/16 | interface eth1 |
| 10.20.28.0/22 | router 10.0.0.2 |
| 0.0.0.0/0 (default) | the internet provider |

A packet for 10.20.30.40 matches the first two; /22 is more specific, so it goes to 10.0.0.2. Each packet carries a **TTL** that every router decreases; at zero it is dropped, which stops loops (and powers `traceroute`). Inside an organisation routers share routes with protocols like **OSPF**; between the tens of thousands of separate networks (**autonomous systems**: providers, clouds, big companies) routes travel by **BGP**, which runs on trust, so one bad BGP announcement can knock big sites offline.

## 6. DNS, step by step

The **domain name system** maps names to addresses. Typing `www.example.com`:

1. **Caches.** The browser and OS check for a recent, unexpired answer.
2. **Recursive resolver.** Otherwise your computer sends one query (usually a UDP packet to port 53) to a resolver run by your provider or a public service.
3. **Root.** If the resolver has nothing cached it asks a **root server**, which replies "ask the `.com` servers". There are 13 named root server identities, each copied in many places worldwide.
4. **TLD.** The `.com` servers reply "ask `example.com`'s name servers".
5. **Authoritative.** `example.com`'s name server answers with an **A record** (IPv4) or **AAAA record** (IPv6).
6. The resolver returns it and caches it for the record's **TTL** (say 300 seconds).

Other records: **CNAME** (alias), **MX** (mail server), **TXT** (text, used for verification), **NS** (which servers are authoritative).

`dns_packet.py` builds the real query bytes without sending them. For `example.com` it is 29 bytes:

```
  0000  12 34 01 00 00 01 00 00 00 00 00 00 07 65 78 61  .4...........exa
  0010  6d 70 6c 65 03 63 6f 6d 00 00 01 00 01           mple.com.....
```

`12 34` is an ID to match the reply, `01 00` asks for recursion, `00 01` means one question. The name is length-prefixed labels: `07` "example", `03` "com", `00` end. Then type A (`00 01`) and class IN (`00 01`). Classic DNS is unencrypted, so anyone on the path sees what you look up; **DNS over HTTPS** and **DNS over TLS** fix that.

## 7. Ports and sockets

An IP address reaches a *computer*; a 16-bit **port** reaches a *program*. A connection is identified by protocol, source IP and port, destination IP and port. Well-known ports: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS (also HTTP/3 over UDP), 5432 PostgreSQL, 6379 Redis. Ports below 1024 need admin rights to bind on Linux. A client's side gets a temporary **ephemeral port**; our echo client printed `127.0.0.1:46638`.

A **socket** is the OS handle you read and write like a file:

```
server:  socket() -> bind(addr, port) -> listen() -> accept() -> recv()/send() -> close()
client:  socket() -> connect(addr, port) ------------------------> send()/recv() -> close()
```

The kernel does the TCP work; your program reads and writes bytes. Python's `socket` module wraps the same C calls, so the Python and C build-alongs look almost identical.

## 8. TCP: reliable streams over an unreliable network

IP is **best effort**: packets can be lost, duplicated or reordered. **TCP** builds a reliable, ordered **byte stream** on top.

**The three-way handshake:**

```
client                                  server
  | -- SYN, seq=1000 ------------------->  |   "my bytes start at 1000"
  | <-- SYN-ACK, seq=5000, ack=1001 -----  |   "mine start at 5000; I expect your 1001"
  | -- ACK, ack=5001 ------------------->  |   connection established
```

Starting numbers are random, making fake packets hard to inject. The handshake costs one round trip before data flows. Closing uses FIN from each side; the side that closes first waits in **TIME_WAIT** so stray old packets can't confuse a new connection, which is why our servers set `SO_REUSEADDR` to restart without "address already in use".

**Reliability.** Every byte has a **sequence number**; the receiver **ACKs** "everything up to byte N". Missing ACK after a timeout (estimated from measured round-trip times) means **retransmit**. Three duplicate ACKs suggest one lost segment, so it is resent at once (**fast retransmit**). The receiver reorders, drops duplicates, and checksums catch corruption.

**Flow control** protects the receiver: each ACK carries a **receive window** ("room for this many more bytes"), and the sender never has more unacknowledged data in flight. This is the **sliding window**.

**Congestion control** protects the routers in between. The sender also keeps a **congestion window** and sends no more than the smaller window allows:

1. **Slow start**: double the window every round trip (exponential, despite the name).
2. **Congestion avoidance**: past a threshold, grow by about one segment per round trip.
3. **On loss**: cut the window, roughly in half. This "additive increase, multiplicative decrease" (AIMD) shares links fairly.

Linux uses **CUBIC** by default; Google's **BBR** (2016) estimates bottleneck bandwidth and round-trip time directly instead of waiting for loss.

**A stream, not messages.** Send "hello" and "world" and the other side may read "hellowor" then "ld". Your protocol must mark message ends: a newline, a length prefix, or HTTP's `Content-Length`. This is the classic beginner bug, and why our client loops:

```python
got = b""
while len(got) < len(data):
    chunk = s.recv(4096)
    if not chunk:
        raise ConnectionError("server closed early")
    got += chunk
```

## 9. UDP

**UDP** adds just ports and a checksum to IP, in an 8-byte header (TCP's is at least 20). No handshake, ACKs, retransmission, ordering or congestion control; each `sendto` is one **datagram** that arrives whole or not at all.

| | TCP | UDP |
|---|---|---|
| Connection | handshake first | none |
| Reliable and ordered | yes | no |
| Message boundaries | no, a byte stream | yes |
| Used for | web, APIs, email, SSH, databases | DNS, video calls, games, live streams, QUIC |

For a video call a late packet is useless, so skipping beats waiting. `udp_echo.py` shows the API: no `listen`, `accept` or `connect`, just `sendto`, `recvfrom` and a timeout because a reply may never come.

## 10. HTTP: 1.1, 2 and 3

An HTTP/1.1 request is text with `\r\n` line endings and a blank line before any body:

```
GET /api/time HTTP/1.1
Host: 127.0.0.1:8080
Accept: */*

```

```
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 26
Connection: close

{"unix_time": 1798356916}
```

Methods: GET, POST, PUT, PATCH, DELETE. Status: 2xx success, 3xx redirect, 4xx client error (404 not found, 429 too many requests), 5xx server error.

| Version | Transport | Key change | Remaining problem |
|---|---|---|---|
| **HTTP/1.1** (1997) | TCP | text; **keep-alive** reuses connections | one request at a time per connection, so browsers open about 6 per site; a slow response blocks those behind it (**head-of-line blocking**) |
| **HTTP/2** (2015) | TCP | binary **frames**, many **streams** multiplexed on one connection, compressed headers | one lost TCP packet stalls *every* stream, since TCP delivers bytes in order |
| **HTTP/3** (2022) | **QUIC** over UDP | streams independent at transport level; TLS 1.3 built in | UDP is sometimes blocked, so browsers fall back to HTTP/2 |

**QUIC**, begun at Google and standardised in 2021, rebuilds TCP's reliability and congestion control over UDP, plus: transport and encryption set up together in one round trip (zero when resuming), a lost packet delays only its own stream, connections identified by an ID so switching from Wi-Fi to mobile data doesn't break them, and encryption of almost everything. It sits on UDP because middleboxes across the internet only pass TCP and UDP.

## 11. TLS: the S in HTTPS

**TLS** gives **confidentiality**, **integrity** and **authentication** (you really are talking to `example.com`). TLS 1.3 needs one round trip:

1. **ClientHello**: supported cipher suites, a random number, and a **key share**: the client's half of an elliptic-curve Diffie-Hellman exchange.
2. **ServerHello**: the chosen cipher and the server's key share. Both sides now compute the same secret, which never crossed the wire. Everything after is encrypted.
3. The server sends its **certificate** (public key and domain name, signed by a **certificate authority**), a **CertificateVerify** signature proving it holds the private key, and **Finished**.
4. The client checks the chain up to a root CA its OS trusts and that the name matches, then sends **Finished**. Data flows.

Public-key maths is slow but lets strangers agree on a secret; that secret drives a fast **symmetric** cipher (AES-GCM or ChaCha20-Poly1305) for the data. Fresh Diffie-Hellman keys per connection give **forward secrecy**: stealing the server's key later doesn't decrypt recorded traffic. A new HTTPS connection over TCP costs one round trip for TCP and one for TLS before the first request; QUIC folds them into one.

## 12. NAT, load balancers and CDNs

**NAT.** Your home has one public IPv4 address and many private ones. When your phone sends from `192.168.1.20:51000`, the router rewrites the source to `<public IP>:40001`, records the mapping, and rewrites replies back. NAT stretched IPv4 for decades but stops outsiders reaching devices directly, so video calls and games use tricks (STUN, TURN) to connect. Many mobile networks add **carrier-grade NAT** shared by thousands of customers.

**Load balancers** spread connections over many servers behind one address. **Layer 4** balancers forward whole TCP connections by IP and port; **layer 7** balancers understand HTTP, route `/api` and `/images` differently, end TLS and retry failures. Methods include **round robin**, **least connections** and **consistent hashing** (the same user lands on the same server, and adding a server moves only a small share). **Health checks** drop dead servers.

**CDNs.** Light in fibre needs tens of milliseconds to cross continents. A **content delivery network** keeps copies on **edge servers** in hundreds of cities, so a user in Bangalore fetches from nearby. CDNs often use **anycast** (one IP announced from many places, BGP picks the nearest), and origins control freshness with headers like `Cache-Control: max-age=3600`.

## 13. Tools of the trade

| Tool | What it does | Try |
|---|---|---|
| `ping` | ICMP echo: reachable? round-trip time? | `ping -c 3 127.0.0.1` |
| `traceroute` | sends packets with TTL 1, 2, 3 ...; each router that drops one reports back, revealing the path | `traceroute example.com` |
| `dig` | queries DNS directly, with TTLs | `dig example.com A`, `dig +trace example.com` |
| `curl` | HTTP from the terminal; `-v` shows headers and TLS summary | `curl -v http://127.0.0.1:8080/` |
| `ss` | lists sockets and listening ports | `ss -tlnp` |
| `tcpdump` | captures packets, one line each | `sudo tcpdump -i lo -n port 9000` |
| Wireshark | the same captures with every layer decoded and "follow TCP stream" | filter `tcp.port == 9000` |

Under `tcpdump`, the echo demo shows section 8 live: `[S]` (SYN), `[S.]` (SYN-ACK), `[.]` (ACK), data as `[P.]`, then `[F.]` (FIN). A line looks roughly like `IP 127.0.0.1.46638 > 127.0.0.1.9000: Flags [S], seq 1234567, win 65495, length 0`. (Illustrative only: `tcpdump` wasn't available on the test machine and needs admin rights.)

## 14. How AI is changing it

- **Traffic shape.** LLM APIs stream tokens over long-lived HTTP responses, often as **server-sent events**, so timeouts and load balancers tuned for quick requests need adjusting.
- **Inside data centres.** Training on thousands of GPUs is limited as much by the network as by the chips; high-bandwidth, low-latency GPU fabrics are now core AI infrastructure.
- **Operations.** Assistants help read packet captures, failing TLS handshakes and logs, but can be confidently wrong; the tools above are how you verify.
- **Security.** Defenders use machine learning to spot unusual traffic; attackers use AI for better phishing. Knowing the protocols lets you tell a real anomaly from noise.

---

## Build along

All code is in [code/cs-core/C05-networks/](../../../code/cs-core/C05-networks/README.md). Everything binds and connects to `127.0.0.1` only.

**1. TCP echo in Python** (two terminals):

```bash
python3 echo_server.py                       # terminal 1
python3 echo_client.py "hello" "namaskara"   # terminal 2
```

```
connected: my side is 127.0.0.1:46638 (an ephemeral port)
echo: hello
echo: namaskara
```

The server's core (condensed; the file adds comments and logging):

```python
with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:   # IPv4, TCP
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", 9000))
    srv.listen()
    while True:
        conn, addr = srv.accept()          # a finished three-way handshake
        with conn:
            while data := conn.recv(4096): # b"" means the client closed
                conn.sendall(data)
```

**2. The same in C.** `make`, then `./echo_server` (port 9001) and `./echo_client 9001 hello namaskara`. Same calls, `socket`, `bind`, `listen`, `accept`, `recv`, `send`, `close`, plus what Python hides: filling a `struct sockaddr_in`, `htons` for network byte order (big-endian, Lesson 1), and looping because `send` may send fewer bytes than asked. They interoperate: `./echo_client 9000 hi` talks to the Python server.

**3. UDP:** `python3 udp_echo.py`.

**4. HTTP from raw sockets:** `python3 tiny_http_server.py`, then:

```bash
curl -v http://127.0.0.1:8080/
curl http://127.0.0.1:8080/api/time
curl "http://127.0.0.1:8080/echo?x=1"        # shows the exact request curl sent
printf 'GET / HTTP/1.1\r\nHost: localhost\r\n\r\n' | nc -q1 127.0.0.1 8080   # HTTP by hand
```

It reads until the blank line ending the headers, splits the request line into method, path and version, and replies:

```python
def response(status: str, body: bytes, content_type: str) -> bytes:
    headers = [f"HTTP/1.1 {status}", f"Content-Type: {content_type}",
               f"Content-Length: {len(body)}", "Connection: close"]
    return ("\r\n".join(headers) + "\r\n\r\n").encode() + body
```

Flask, FastAPI and Express do this at the bottom, plus routing, concurrency, hardening and years of edge cases.

**5. Subnets and DNS bytes:** `python3 subnet.py`, `python3 dns_packet.py`.

## Key terms

- **Layer / encapsulation / OSI / TCP/IP**
- **Ethernet frame / MAC address / switch / MTU / ARP**
- **IPv4 / IPv6 / CIDR / subnet mask / network and broadcast address / private range / loopback / DHCP**
- **Default gateway / routing table / longest prefix match / TTL / OSPF / BGP**
- **DNS / recursive resolver / root / TLD / authoritative / A, AAAA, CNAME, MX**
- **Port / ephemeral port / socket**
- **TCP / handshake / sequence number / ACK / retransmission / TIME_WAIT / flow control / congestion control / slow start / AIMD**
- **UDP / datagram**
- **HTTP / keep-alive / head-of-line blocking / multiplexing / QUIC**
- **TLS / certificate / certificate authority / key exchange / forward secrecy**
- **NAT / load balancer (L4, L7) / consistent hashing / CDN / anycast**

## Check yourself

1. For `172.16.5.77/27`, give the mask, network, broadcast and usable hosts. Check with `python3 subnet.py 172.16.5.77/27`.
2. Your laptop has never visited `example.org`. List every lookup and handshake before the first byte of HTML arrives over HTTPS on HTTP/1.1.
3. What is the difference between flow control and congestion control, and whom does each protect?
4. Why didn't HTTP/2 fully fix head-of-line blocking, and how does HTTP/3 fix it?

## Try this next

1. **Many clients.** Our servers handle one client at a time; prove it with two open clients. Fix the Python server with a thread per connection, then with `asyncio` so one thread serves many.
2. **A message protocol.** Prefix each message with a 4-byte big-endian length (`struct.pack("!I", n)`), write `recv_exact(sock, n)`, and test 100 messages sent in a tight loop.
3. **Grow the HTTP server.** Serve files from a folder with the right `Content-Type` and a check that `..` cannot escape it, add keep-alive, and add `POST /api/echo`. Test each with `curl -v`.

## Go deeper (MTech / PhD level)

- **Computer Networking: A Top-Down Approach** by James Kurose and Keith Ross: the most widely used course text, with Wireshark labs.
- **Computer Networks: A Systems Approach** by Larry Peterson and Bruce Davie: why protocols are designed as they are, including congestion control and data-centre networks.
- **TCP/IP Illustrated, Volume 1** by W. Richard Stevens (second edition with Kevin Fall): every protocol shown through real packet traces.
- **UNIX Network Programming, Volume 1** by W. Richard Stevens, Bill Fenner and Andrew Rudoff: the reference for the C socket API and server concurrency models.
- **"Congestion Avoidance and Control"** by Van Jacobson (1988): the paper behind TCP congestion control, written after the early internet's congestion collapses.

**Back to:** [README](../../reference/contents.md)
