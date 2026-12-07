#!/usr/bin/env python3
"""Verify release-file integrity and run four exact-arithmetic checkers."""
import hashlib, os, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent
if not __debug__ or os.environ.get("PYTHONOPTIMIZE","") not in ("","0"):
    raise SystemExit("Assertions are required; run Python without optimization.")
entries = {}
for line in (ROOT / "SHA256SUMS").read_text(encoding="ascii").splitlines():
    digest, name = line.split("  ", 1)
    path = (ROOT / name).resolve()
    if name in entries or ROOT not in path.parents or len(digest) != 64:
        raise SystemExit("Invalid manifest entry: " + name)
    if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
        raise SystemExit("Hash mismatch: " + name)
    entries[name] = digest
expected = {
    "README.md","check-transfer.py","check_a2.py","check_r14_r15.py",
    "r13/certificates153_scan.json","r13/certificates155_13.json",
    "r13/rebuild152_13.json","r13/rebuild154_13.json",
    "r14-r15/certificates152.json","r14-r15/certificates152_capacity.json",
    "run_all.py","verify-r13-frozen.mjs","weights197.json",
}
if set(entries) != expected:
    raise SystemExit("Manifest does not cover exactly the thirteen release inputs")
print("SHA256 PASS",len(entries),"files",flush=True)
subprocess.run(["node","--version"],cwd=ROOT,check=True)
print("Python",sys.version.split()[0],flush=True)
for command in [
    ["node","verify-r13-frozen.mjs","r13"],
    [sys.executable,"check_a2.py","weights197.json"],
    [sys.executable,"check_r14_r15.py","r14-r15"],
    [sys.executable,"check-transfer.py"],
]:
    print("RUN", " ".join(command),flush=True)
    subprocess.run(command,cwd=ROOT,check=True)
print("PASS all four checks (861 local records plus tails and transfer arithmetic)",flush=True)
