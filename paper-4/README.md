# Paper 4 — Eventual sharpness for divisibility sets of intermediate arity

Pablo Poletti · [ORCID](https://orcid.org/0009-0007-7316-868X)

Frozen reproducibility supplement for the exact-r variant, r = 13, 14, 15. This is the first public release of the supplement; manuscript and DOI will be linked when available.

## Reproduce
```sh
cd paper-4/release-supplement
sha256sum SHA256SUMS
sha256sum -c SHA256SUMS
python run_all.py
```
Manifest SHA-256: 5e9c91388b6b2979954c7144f68f95f549252cc2f3e4837c373f125023babd79.

Author-side frozen replay (Node 22.23.5, Python 3.12.3): 13/13 input hashes, 861/861 finite records, tails and transfer arithmetic PASS. The checks do not verify the whole mathematical proof. See [licenses](LICENSES.md). AI-assisted research; no human peer review or full Lean proof claimed. No independent external review of Paper 4 is claimed.