# Paper 4 — review guide for the exact-r variant

Author-supplied source guide (2026-12-07), prepared with ChatGPT. This is not an external library entry, a filed independent check, or a claim page.

## Edition and rights

Pablo Poletti, *Eventual sharpness for divisibility sets of intermediate arity*, preprint, version 1.0, 7 December 2026, 11 pp. [Zenodo DOI](https://doi.org/10.5281/zenodo.24946919); [alphaXiv](https://www.alphaxiv.org/abs/2612.intermediate-arity-divisibility-sets); [frozen PDF and TeX](https://github.com/PabloPoletti/Erdos-13/tree/03189a3b384e8579934695cf3ff7947129b6a1a4/paper-4). PDF SHA-256 `4a3a1a4500db420c71f9ecc2648baa5ad367daf1ff3ac03929b9ca5418c11a55`, verified by downloading from Zenodo. Source SHA-256 `10618fa31182a0345ff9c9f5704eed76fc8b2c680b536555d3a71a620ff74f51`. Cross-platform PDF byte identity with alphaXiv has not been checked. [Rights](https://github.com/PabloPoletti/Erdos-13/tree/03189a3b384e8579934695cf3ff7947129b6a1a4/paper-4/LICENSES.md): CC BY 4.0 for original manuscript/data/documentation; Apache-2.0 for original verifier code.

## Relevance to the problem record

The [E0013 record](https://github.com/plasma-ai/erdos/blob/80314a4cda50ffcfe1898fadda8d5171ac1be0f9/wiki/problems/integer_sequences/E0013/_index.md) records the eventual exact bound for the repeated-summand variant as stated for r >= 16, and lists 3 <= r <= 15 as open in that record. The new paper treats r = 13, 14, 15. If accepted as a related source, it supports a corresponding qualification that the bound is now *stated* for fixed r >= 13, leaving 3 <= r <= 12 outside the scope of these preprints. No change to the solved standing of the original two-summand problem is proposed, and no priority or whole-theorem verification tier is claimed.

## Results, in the paper's notation

**Theorem 1 (pp. 1–2; proof pp. 9–10).** Property P_r means that no member divides a sum of exactly r strictly larger members of the set, with repetitions allowed. Fix r in {13,14,15}. For a set A with actual maximum M >= M_star(r) and size at least (1/(r+1) - epsilon_r)M, the theorem states A lies entirely in (M/2,M]. In particular its size is at most ceil(M/(r+1)). At fixed maximum M >= M_star, equality is attained by [f+1,M], and also [f,M] minus {M-1} if M is congruent to r modulo r+1, where f = floor(rM/(r+1)). In the stated density range there are at most 2d+1 holes in [min A,M], where d = ceil(M/(r+1)) - |A|. For integer N >= (r+1)M_star the maximum size over P_r subsets of [1,N] is exactly ceil(N/(r+1)). The explicit constants are sufficient, not optimal.

| r | epsilon_r | Ambient threshold (r+1)M_star |
|---|---|---|
| 13 | 16907/311886120000 | 143376349125503504928225025952174722362532 |
| 14 | 7843/193616640000 | 761809445126295346175737956182669716407705 |
| 15 | 5627/182250000000 | 3651680612152895656239062113322578935845040 |

**Lemma 4 (pp. 3–7).** Let r in {13,14,15}, E=200r^3, s=1/r+1/E, rho=1-1/(r+1)-1/(200r^2), theta=rho*s, and n_loc=10^6*r*E. For a finite P_r set B with maximum n >= n_loc and |B intersect (u,n]| >= theta(n-u) for every 0 <= u <= n, the trim of Lemma 2 discards pivots with quotient index e<E. The lemma states that no retained pivot is at most n/r, and hence at most E elements of B are at most n/r. It is the main arity-specific local exclusion.

**Lemma 7 (pp. 8–9).** Uniform sublinear error, via the capacity envelope and power contraction; the subsequent transfer applies Paper 1's upper-half theorems. See the exact hypotheses and proof in the PDF, not a substitute theorem statement here.

## Finite checks and independent-review entry points

The variable p=n/a is the inverse anchor ratio. Section 4 gives the phase model and inequalities, bank coverage, singleton endpoints and analytic tails.

| r | bank | closed range / union | records |
|---|---|---|---:|
| 13 | B197 | [13,105/8] | 25 |
| 13 | B155 | [105/8,1685/128] | 81 |
| 13 | B153 | [1685/128,1941/128] union [973/64,16] | 38 |
| 13 | B154 (reconstructed) | [1941/128,973/64] | 6 |
| 13 | B152 (reconstructed) | [16,85] | 277 |
| 14 | B152 (original) | [14,68] | 221 |
| 15 | B152 (original) | [15,68] | 213 |

Total 861 records, including 25 B197 closed cells with common weights, and 6 B154 alternatives in 3 cells. The analytic tails cover p >= 85 for r=13 and p >= 68 for r=14,15. The ranges describe the bank coverage, not a count of disjoint intervals. Exact margins and the open/point counts are printed in Section 4.

[Frozen supplement](https://github.com/PabloPoletti/Erdos-13/tree/ceb8257a245cadb57dcc03e8112b088296c026c3/paper-4/release-supplement), manifest SHA-256 `5e9c91388b6b2979954c7144f68f95f549252cc2f3e4837c373f125023babd79`. The source package requires Node.js >=18 and Python >=3.10 (standard libraries only). Run `sha256sum -c SHA256SUMS` then `python run_all.py` from release-supplement, without Python optimization. Author-side replay: 13/13 input hashes, 861/861 records, tail and transfer checks pass. A separate checker written from the mathematical specification would be valuable; especially phase geometry, closed/open endpoints, B154 dense block and B197 quadrature correction, and the exact threshold arithmetic. The existing replay is not an independent check of the theorem.

## Dependencies and standing

Paper 1 (DOI 10.5281/zenodo.24760882), Kneser's theorem and the residue/exit/core methods attributed to Jordan and Paper 2. The local and global arguments are stated without assuming Jordan's unrestricted additive-error theorem. The combined range r>=13 also relies on Paper 2 (DOI 10.5281/zenodo.24942002), whose finite component has [independent external evidence](https://github.com/plasma-ai/erdos/tree/80314a4cda50ffcfe1898fadda8d5171ac1be0f9/library/integer_sequences/poletti_2026_effective_density_descent_eventual_sharpness_large_arity_divisibility_sets/evidence). Paper 3 (DOI 10.5281/zenodo.24943248) is a consequence/application in the reduced deficit window, not an input. AI-assisted preprint; ChatGPT, Codex, Claude disclosed; not independently human peer reviewed, no complete Lean proof, no independent external review of Paper 4 as of this guide. No claim to a new solution of E0013 itself.
