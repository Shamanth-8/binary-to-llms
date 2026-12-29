"""dns_packet.py: build a DNS query by hand and read it back. Sends NOTHING on the network.

Shows exactly what bytes your computer sends to a DNS resolver when you look up a name,
and how a reply's answer record is laid out. Everything stays in memory.
Run: python3 dns_packet.py               (uses example.com)
     python3 dns_packet.py www.college.example
"""
import struct
import sys

def build_query(name: str, qid: int = 0x1234, qtype: int = 1) -> bytes:
    # Header: id, flags (0x0100 = "recursion desired"), 1 question, 0 answers, 0, 0
    header = struct.pack("!HHHHHH", qid, 0x0100, 1, 0, 0, 0)
    # Name: each label is a length byte then the letters, ending in a zero byte
    qname = b"".join(bytes([len(p)]) + p.encode() for p in name.split(".")) + b"\x00"
    question = qname + struct.pack("!HH", qtype, 1)      # type A (=1), class IN (=1)
    return header + question

def parse_name(data: bytes, pos: int) -> tuple[str, int]:
    labels = []
    while True:
        length = data[pos]
        if length == 0:
            return ".".join(labels), pos + 1
        if length & 0xC0 == 0xC0:                       # compression pointer (two top bits set)
            ptr = struct.unpack("!H", data[pos:pos + 2])[0] & 0x3FFF
            name, _ = parse_name(data, ptr)
            labels.append(name)
            return ".".join(labels), pos + 2
        labels.append(data[pos + 1:pos + 1 + length].decode())
        pos += 1 + length

def hexdump(b: bytes) -> None:
    for i in range(0, len(b), 16):
        chunk = b[i:i + 16]
        print(f"  {i:04x}  {chunk.hex(' '):<47}  {''.join(chr(c) if 32 <= c < 127 else '.' for c in chunk)}")

name = sys.argv[1] if len(sys.argv) > 1 else "example.com"
q = build_query(name)
print(f"DNS query for {name!r}: {len(q)} bytes (this is the whole UDP payload sent to port 53)")
hexdump(q)
qid, flags, qd, an, ns, ar = struct.unpack("!HHHHHH", q[:12])
qname, pos = parse_name(q, 12)
qtype, qclass = struct.unpack("!HH", q[pos:pos + 4])
print(f"parsed back: id=0x{qid:04x} flags=0x{flags:04x} questions={qd} name={qname} type={qtype} class={qclass}")

# Now fake what a resolver would send back: same header with the "response" bit,
# one answer that points back to the name at offset 12, type A, TTL 300, IP 192.0.2.10
# (192.0.2.0/24 is reserved for documentation, so this is clearly a made-up address).
answer = struct.pack("!HHHIH", 0xC00C, 1, 1, 300, 4) + bytes([192, 0, 2, 10])
reply = struct.pack("!HHHHHH", qid, 0x8180, 1, 1, 0, 0) + q[12:] + answer
print(f"\nA made-up reply: {len(reply)} bytes")
hexdump(reply)
pos = len(q)                                          # answers start after the question
rname, pos = parse_name(reply, pos)
rtype, rclass, ttl, rdlen = struct.unpack("!HHIH", reply[pos:pos + 10])
ip = ".".join(str(x) for x in reply[pos + 10:pos + 10 + rdlen])
print(f"answer: {rname} type={rtype} ttl={ttl}s address={ip}")
