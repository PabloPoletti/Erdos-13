# Paper 4 — Eventual sharpness for divisibility sets of intermediate arity

Pablo Poletti · [ORCID](https://orcid.org/0009-0007-7316-868X)

Frozen reproducibility supplement for the exact-r variant, r = 13, 14, 15. [Final manuscript source](Poletti-intermediate-arity.tex) · Version 1.0. PDF deposit and DOI pending. The final PDF prepared for deposit has SHA-256 `c444fdbc3e2f42b3e31bc2abc65566a6172ecc1bcb0a2b369dda74283a6b2445`; the source SHA-256 is `10618fa31182a0345ff9c9f5704eed76fc8b2c680b536555d3a71a620ff74f51`.

## Reproduce
```sh
cd paper-4/release-supplement
sha256sum SHA256SUMS
sha256sum -c SHA256SUMS
python run_all.py
```
Manifest SHA-256: 5e9c91388b6b2979954c7144f68f95f549252cc2f3e4837c373f125023babd79.

Author-side frozen replay (Node 22.23.5, Python 3.12.3): 13/13 input hashes, 861/861 finite records, tails and transfer arithmetic PASS. The checks do not verify the whole mathematical proof. See [licenses](LICENSES.md). AI-assisted research; no human peer review or full Lean proof claimed. No independent external review of Paper 4 is claimed.

[Exact frozen supplement](https://github.com/PabloPoletti/Erdos-13/tree/ceb8257a245cadb57dcc03e8112b088296c026c3/paper-4/release-supplement). The companion Paper 2 has [external computational evidence](../EXTERNAL-EVIDENCE.md); this is not an assessment of Paper 4.
