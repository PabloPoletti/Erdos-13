# Paper 4 — Eventual sharpness for divisibility sets of intermediate arity

Pablo Poletti · [ORCID](https://orcid.org/0009-0007-7316-868X)

Frozen reproducibility supplement for the exact-r variant, r = 13, 14, 15. [Final manuscript source](Poletti-intermediate-arity.tex) · Version 1.0. [Zenodo DOI](https://doi.org/10.5281/zenodo.24946919) · [alphaXiv](https://www.alphaxiv.org/abs/2612.intermediate-arity-divisibility-sets). The final PDF prepared for deposit has SHA-256 `4a3a1a4500db420c71f9ecc2648baa5ad367daf1ff3ac03929b9ca5418c11a55`; the source SHA-256 is `10618fa31182a0345ff9c9f5704eed76fc8b2c680b536555d3a71a620ff74f51`.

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

The exact PDF to be deposited is 421057 bytes, with 11 pages. The final distribution package contains the PDF, TeX, exact reproduction ZIP, rights notices and checksum manifest. The PDF has been deposited; the SHA-256 above identifies the author-side file supplied for deposit. All six file sizes and MD5 checksums published by Zenodo were matched against the author-side distribution package. ORCID lists the preprint with DataCite as source. The [local PDF mirror](Poletti-intermediate-arity.pdf) was downloaded from Zenodo and verified against both the expected SHA-256 and MD5. Cross-platform identity with alphaXiv is not yet established.

[Author-supplied review guide](REVIEW-GUIDE.md): exact result statements, dependencies and finite-check entry points, not an independent review.

## Version 1.0 clarification

[Weighted-row dictionary and A2 endpoint arrangement](ROW-DICTIONARY.md) defines the 125 serialized weighted records and clarifies that all pairwise crossings among the ten visits' endpoint lines and the three horizontal lines must be included. This separate note leaves the frozen release, PDF and checksums unchanged.
