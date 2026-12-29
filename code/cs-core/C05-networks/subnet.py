"""subnet.py: IPv4 subnetting by hand with bit operations, checked against Python's ipaddress.

Run: python3 subnet.py                 (worked examples from the lesson)
     python3 subnet.py 10.20.30.40/22  (your own)
"""
import ipaddress
import sys

def to_int(ip: str) -> int:
    a, b, c, d = (int(x) for x in ip.split("."))
    return (a << 24) | (b << 16) | (c << 8) | d

def to_ip(n: int) -> str:
    return ".".join(str((n >> s) & 0xFF) for s in (24, 16, 8, 0))

def subnet(cidr: str) -> dict:
    ip, prefix = cidr.split("/")
    prefix = int(prefix)
    mask = (0xFFFFFFFF << (32 - prefix)) & 0xFFFFFFFF   # prefix ones, then zeros
    network = to_int(ip) & mask                         # keep the network bits
    broadcast = network | (~mask & 0xFFFFFFFF)          # set all host bits to 1
    hosts = max(2 ** (32 - prefix) - 2, 0) if prefix < 31 else 2 ** (32 - prefix)
    return {
        "address": ip, "prefix": prefix,
        "mask": to_ip(mask), "mask_bits": f"{mask:032b}",
        "network": to_ip(network), "broadcast": to_ip(broadcast),
        "first_host": to_ip(network + 1) if prefix < 31 else to_ip(network),
        "last_host": to_ip(broadcast - 1) if prefix < 31 else to_ip(broadcast),
        "usable_hosts": hosts,
    }

def check(cidr: str) -> None:
    r = subnet(cidr)
    net = ipaddress.ip_network(cidr, strict=False)      # the standard library's answer
    assert r["network"] == str(net.network_address)
    assert r["broadcast"] == str(net.broadcast_address)
    assert r["mask"] == str(net.netmask)
    bits = " ".join(r["mask_bits"][i:i + 8] for i in range(0, 32, 8))
    print(f"{cidr}")
    print(f"  mask        {r['mask']:<16} {bits}")
    print(f"  network     {r['network']}")
    print(f"  broadcast   {r['broadcast']}")
    print(f"  hosts       {r['first_host']} to {r['last_host']}  ({r['usable_hosts']} usable)")

examples = sys.argv[1:] or ["192.168.1.130/24", "192.168.1.130/26", "10.20.30.40/22", "172.16.5.9/30"]
for e in examples:
    check(e)
print("all results match the ipaddress module")

# Splitting a /24 into four /26 subnets
print("\n192.168.1.0/24 split into /26 subnets:")
for sub in ipaddress.ip_network("192.168.1.0/24").subnets(new_prefix=26):
    print(" ", sub, "hosts", sub.network_address + 1, "to", sub.broadcast_address - 1)
