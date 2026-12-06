# Paper 2 — Reproducibility supplement

Pablo Poletti (2026), *Effective density descent and eventual sharpness for large-arity divisibility sets*. [Preprint on alphaXiv](https://www.alphaxiv.org/abs/2612.large-arity-divisibility-density-descent) · [R4 manuscript PDF](Poletti-density-descent-R4.pdf).

The preprint derives eventual sharpness and a fixed-maximum stability and equality classification for the exact-r formulation with r ≥ 16, with an effective sufficient threshold. Its proof uses the upper-half theorem of Paper 1 and attributes residue trimming, translation exits and repeated cores to Jordan's work.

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

Cite the preprint and this repository's specific commit when using the supplement. The original verifier is licensed under Apache-2.0; the original certificate bank and verification results are licensed under CC-BY-4.0. See [LICENSES.md](LICENSES.md) for the exact file scope, legal terms, attribution, and application to the audited edition. The manuscript PDF and LaTeX source retain their existing publication terms.
