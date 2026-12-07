# Results, sources and verification scope

The property P_r forbids any member of a finite positive-integer set from
dividing a sum of exactly r strictly larger members, with repetitions allowed.
The original two-summand question is settled by Bedert. Jordan's reported
formal result concerns the additive-error bound for general r. The preprints
here concern refinements of the exact-r variant, not a new claim on the
original problem.

| Source | Result as stated in the source | Evidence and dependencies |
| --- | --- | --- |
| [Paper 1](paper-1/) · [DOI](https://doi.org/10.5281/zenodo.24760882) | For fixed r ≥ 3 and actual maximum M ≥ 128r²(r+1), upper-half sets with P_r have at most ceil(M/(r+1)) members; equality families and stability are specified in Theorems 1, 2 and 4. | Mathematical proof; no load-bearing computation. [External library card](https://github.com/plasma-ai/erdos/tree/8d1fd1a4767369ef7be7df3bc669039acae9577e/library/integer_sequences/poletti_2026_sharp_bounds_extremal_configurations_divisible_sum_free_sets_upper_half). |
| [Paper 2](paper-2/) · [DOI](https://doi.org/10.5281/zenodo.24942002) | For r ≥ 16, Theorem 7 gives an explicit sufficient threshold for the unrestricted eventual exact bound, a fixed-maximum stability statement and equality classification. | Paper 1, Kneser's theorem, and Lemma 3's finite rational exclusion. [External library card](https://github.com/plasma-ai/erdos/tree/8d1fd1a4767369ef7be7df3bc669039acae9577e/library/integer_sequences/poletti_2026_effective_density_descent_eventual_sharpness_large_arity_divisibility_sets); [independent evidence](https://github.com/plasma-ai/erdos/tree/8d1fd1a4767369ef7be7df3bc669039acae9577e/library/integer_sequences/poletti_2026_effective_density_descent_eventual_sharpness_large_arity_divisibility_sets/evidence). |
| [Paper 3](paper-3/) · [DOI](https://doi.org/10.5281/zenodo.24943248) | For fixed actual maximum in the upper half and the deficit range in its Theorem 1, exact boundary-pattern enumeration; subsequent results give eventual polynomials, a semigroup formula and an analytic counting limit. | Paper 1; Paper 2 for the restricted global application in Section 6. No computational certificate is a proof premise. Not listed in the external problem record: enumerative rather than an improvement of the exact extremal bound. |

| [Paper 4](paper-4/) · [DOI](https://doi.org/10.5281/zenodo.24946919) | Theorem 1 states eventual exact global sharpness for r = 13, 14, 15; fixed-maximum stability and equality classification. With Paper 2, eventual exact bound for fixed r ≥ 13. Extends Paper 3's counting application to the reduced deficit window for these arities. | Paper 1, Kneser, finite local exclusions and global transfer. Author-side replay 861/861; no independent external whole-paper assessment. |

## Evidence and limitations

- Paper 1: Erdős Problems AI reports a step-by-step reading of the stated
  theorems with no error found. Its independent small-maximum enumeration is
  illustrative and is not a proof for all maxima.
- Paper 2: Erdős Problems AI independently checked the 177 rational
  certificates, including complete parameter coverage and exact margins,
  and reproduced the author's verifier. Its report records negative controls
  and explicitly limits the computation to the finite certificate conditions.
  The paper was read with no error found. The [external report](https://github.com/plasma-ai/erdos/tree/8d1fd1a4767369ef7be7df3bc669039acae9577e/library/integer_sequences/poletti_2026_effective_density_descent_eventual_sharpness_large_arity_divisibility_sets/evidence)
  is the authoritative account of that independent check.
- Paper 3: author-side AI-assisted mathematical and computational checks;
  no external whole-paper review is claimed.

The manuscripts are AI-assisted preprints, with use of ChatGPT, Codex and Claude
disclosed in the manuscripts. None is claimed to have undergone academic peer
review or complete Lean verification. The external library does not assign a
verified whole-theorem tier to these preprints. No independent-review tier is
asserted by the author.

The evidence references above are pinned to the external repository revision
`8d1fd1a4767369ef7be7df3bc669039acae9577e`. The external repository is maintained independently. Its
[problem record](https://github.com/plasma-ai/erdos/blob/8d1fd1a4767369ef7be7df3bc669039acae9577e/wiki/problems/integer_sequences/E0013/_index.md)
records the exact global bound as stated for r ≥ 16 and the range 3 ≤ r ≤ 15
as open in that record.
