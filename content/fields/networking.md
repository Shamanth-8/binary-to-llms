---
name: "Computer networks"
floor: systems
languages: [c, go, python, rust]
books: [C5, M10]
order: 23
---

How machines talk across a room or an ocean.

## What it is

Data is cut into packets, each with an address, and passed from router to router. Layers of rules, called protocols, make sure it arrives complete and in order. Network engineers design, secure and repair those paths.

> **Real-life example:** Posting a long book as numbered postcards: they may travel by different routes, and the reader puts them back in order.

## The main ideas

- **IP address:** where a machine lives
- **DNS:** the phone book of the internet
- **TCP:** checks everything arrived in order
- **Router:** chooses the next hop
- **Port:** which program the data is for

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Trace a web request
2. Write a chat over sockets
3. Learn addressing and subnets
4. Watch packets in Wireshark
5. Build a home lab

**Build this first:** A chat program for two computers on the same Wi-Fi.

### Level 2: Confident

- Read a packet capture
- Set up subnets and routing
- Write a small protocol

### Level 3: Advanced

- Congestion control
- Routing between networks with BGP
- Software-defined networks

### Level 4: Master's level

- Queueing theory and measurement
- Datacentre networks
- Programmable switches

**A master's-size project:** Compare two congestion control methods in a simulator and on your own network.

## Learn it, level by level

**1. Beginner.** Networks move data between machines as small **packets**. Every machine has an **IP address**, every program a **port**. **DNS** turns names like example.com into addresses, much like a phone book.

**2. Confident.** The **layers**: physical links, IP for routing across networks, TCP for reliable ordered delivery (or UDP for fast, lossy delivery), and applications such as HTTP on top. Learn `ping`, `traceroute` and Wireshark to see this happen.

**3. Advanced.** Advanced topics: routing (BGP), congestion control, TLS, load balancing, NAT and firewalls, and network programming with sockets and async I/O.

**4. Master's level.** Master's level: software-defined networking, data-centre networks, network measurement and security research (see C5).

## See it in code

```python
import socket, threading

# A tiny TCP echo server and a client, both on your own machine.
srv = socket.socket()
srv.bind(("127.0.0.1", 0)); srv.listen()
port = srv.getsockname()[1]

def serve():
    conn, addr = srv.accept()
    with conn:
        data = conn.recv(1024)
        conn.sendall(b"echo: " + data.upper())

threading.Thread(target=serve, daemon=True).start()
with socket.create_connection(("127.0.0.1", port)) as c:
    c.sendall(b"hello from the client")
    print(c.recv(1024).decode())
print("the name localhost resolves to", socket.gethostbyname("localhost"))
```

**What you should see:** The client's message comes back in capitals through a real TCP connection. Every web request uses this same connect, send, receive pattern underneath.

```text
echo: HELLO FROM THE CLIENT
the name localhost resolves to 127.0.0.1
```

## Tools you will meet

- Wireshark
- ping and traceroute
- Cisco Packet Tracer
- iperf

## Where it can lead

- Network engineer
- Network automation engineer
- Telecoms engineer

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A Protocol for Packet Network Intercommunication](https://doi.org/10.1109/tcom.1974.1092259) (Cerf and others, 1974). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Congestion avoidance and control](https://doi.org/10.1145/52324.52356) (Jacobson, 1988). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [BBR: Congestion-Based Congestion Control](https://doi.org/10.1145/3009824) (Cardwell and others, 2016). Paper. Read it with a question in mind: what has changed since it was published?
4. *Computer Networking: A Top-Down Approach* (Kurose and Ross, first published 2000). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
