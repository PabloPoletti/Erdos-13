# Paper 2 — Reproducibility supplement

Pablo Poletti (2026), *Effective density descent and eventual sharpness for large-arity divisibility sets*. [Preprint on alphaXiv](https://www.alphaxiv.org/abs/2612.large-arity-divisibility-density-descent) · [Zenodo DOI](https://doi.org/10.5281/zenodo.24942002) · [R4 manuscript PDF](Poletti-density-descent-R4.pdf).

The preprint derives eventual sharpness and a fixed-maximum stability and equality classification for the exact-r formulation with r ≥ 16, with an effective sufficient threshold. Its proof uses the upper-half theorem of Paper 1 and attributes residue trimming, translation exits and repeated cores to Jordan's work.

The [Zenodo deposit](https://doi.org/10.5281/zenodo.24942002) archives the manuscript and the full reproducibility supplement. Its published MD5 checksums match the six scientific assets in this repository (PDF, TeX, certificate bank, verifier, verification results and SHA256SUMS).

## Reproduce the finite verification

Use Node.js (the archived successful run used v22.23.5). No external dependencies, solver or search are required.

```sh
cd paper-2
sha256sum -c SHA256SUMS
node verify-frozen149.mjs certificates149.json
```

On Windows, PowerShell's `Get-FileHash -Algorithm SHA256` can be used to check the two files against the manifest.

The two frozen files are byte-identical to the files identified by SHA-256 in the manuscript. The verifier uses BigInt exact rational arithmetic and checks the 88 open intervals, 89 singleton cuts, affine breakpoint order and rational inequalities. Compare the result with [verification-results.json](verification-results.json), transcribed from the archived successful execution and independently reproduced in a JavaScript runtime.

The certificate check is only the finite component of the mathematical proof. It does not establish the rest of the argument automatically, constitute peer review, or amount to a Lean kernel verification.

## Independent verification

The [Erdős Problems AI library](https://github.com/plasma-ai/erdos/tree/main/library/integer_sequences/poletti_2026_effective_density_descent_eventual_sharpness_large_arity_divisibility_sets) records an independent exact-rational checker written from Lemma 3 of the manuscript. Its report confirms all 177 certificates and the same margins and coverage. The independent computation and mathematical reading do not constitute peer review or a complete Lean proof.

## Citation and rights

Cite the preprint and this repository's specific commit when using the supplement. The original verifier is licensed under Apache-2.0; the original certificate bank and verification results are licensed under CC-BY-4.0. See [LICENSES.md](LICENSES.md) for the exact file scope, legal terms, attribution, and application to the audited edition. The original R4 manuscript PDF and LaTeX source are separately licensed under CC BY 4.0; see [RIGHTS.md](../RIGHTS.md). All frozen assets are identified in the [archive manifest](../ARCHIVE-SHA256SUMS). A separate checked Markdown transcription of the PDF is not yet provided.

## Pinned external evidence

The independent [evidence report](https://github.com/plasma-ai/erdos/tree/8d1fd1a4767369ef7be7df3bc669039acae9577e/library/integer_sequences/poletti_2026_effective_density_descent_eventual_sharpness_large_arity_divisibility_sets/evidence) and [result pages](https://github.com/plasma-ai/erdos/tree/8d1fd1a4767369ef7be7df3bc669039acae9577e/library/integer_sequences/poletti_2026_effective_density_descent_eventual_sharpness_large_arity_divisibility_sets) identify the exact edition read at [the audited author revision](https://github.com/PabloPoletti/Erdos-13/tree/9ab412dfaed22fb486024634d29e3e467d10ec2d/paper-2). The new licensing notice explicitly applies to these same bytes. The external program is linked, not republished or represented as the author's code.

See [external bibliographic and reproducibility evidence](../EXTERNAL-EVIDENCE.md) for the scope and direct sources.
