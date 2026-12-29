"""Track T14, step 5: find quantum-vulnerable crypto in a code base.

The first job in any post-quantum migration is an inventory: where do we
use RSA, elliptic curves or Diffie-Hellman? This scanner looks for common
names in source and config files and writes a CSV you can sort.

Run: python3 05_crypto_inventory.py [folder]   (default: this repository)
"""
import csv
import re
import sys
from pathlib import Path

PATTERNS = {
    "RSA": r"\bRSA\b|rsa_|RSA_|PKCS1|RSAPublicKey|rsa\.generate",
    "Elliptic curve (ECDSA/ECDH)": r"ECDSA|ECDH|secp256|prime256v1|P-256|ec\.generate|Ed25519|X25519|curve25519",
    "Diffie-Hellman": r"\bDH\b|DiffieHellman|dhparam|\bDHE\b",
    "Post-quantum already": r"ML-KEM|MLKEM|Kyber|ML-DSA|Dilithium|SLH-DSA|SPHINCS|FN-DSA|Falcon",
}
EXTS = {".py", ".js", ".ts", ".java", ".go", ".rs", ".c", ".h", ".cpp", ".conf", ".yml", ".yaml", ".json", ".toml", ".md"}


def scan(root: Path):
    rows = []
    for path in root.rglob("*"):
        if path.suffix not in EXTS or not path.is_file() or "node_modules" in path.parts or "site" in path.parts:
            continue
        try:
            lines = path.read_text(errors="ignore").splitlines()
        except OSError:
            continue
        for no, line in enumerate(lines, 1):
            for kind, pat in PATTERNS.items():
                if re.search(pat, line):
                    rows.append((kind, str(path.relative_to(root)), no, line.strip()[:100]))
    return rows


if __name__ == "__main__":
    root = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parents[3])
    rows = scan(root)
    out = Path(__file__).with_name("inventory.csv")
    with out.open("w", newline="") as f:
        csv.writer(f).writerows([("kind", "file", "line", "text"), *rows])
    counts = {}
    for kind, *_ in rows:
        counts[kind] = counts.get(kind, 0) + 1
    print(f"Scanned {root}")
    for kind in PATTERNS:
        print(f"  {kind:30} {counts.get(kind, 0):5} lines")
    print(f"Details written to {out.name}. Real inventories also check certificates, TLS settings and hardware.")
