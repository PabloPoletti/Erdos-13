# Intermediate-arity divisibility sets: reproduction supplement

This frozen package contains the six JSON certificate banks and four fixed B197 weights, the exact-arithmetic verifiers and threshold checker. The r13 B152/B154 banks were reconstructed; B153/B155 are historical frozen rows; the r14/r15 banks are original recovered rows. No optimizer or historical research archive is required.

Requirements: Node.js 18+ and Python 3.10+ (standard libraries only). From this directory run:
```
python run_all.py
```
Do not use Python -O or PYTHONOPTIMIZE. The script checks SHA256SUMS and runs:
- node verify-r13-frozen.mjs r13 (402 records)
- python check_a2.py weights197.json (25 closed cells and tail)
- python check_r14_r15.py r14-r15 (221 + 213 records and tails)
- python check-transfer.py (exact threshold arithmetic)

861 local records total. The finite checks establish rational certificate inequalities and coverage; the proof also requires the mathematical modeling, analytic tail and transfer arguments and the upper-half theorems. Neither these checks nor AI-assisted audits constitute peer review or complete Lean formalization. See the associated manuscript and file-specific license notice for citation and rights.
