# Erdős Problem 13 — exact-r divisibility sets

Public preprints and reproducibility materials by **Pablo Poletti**, independent researcher, Argentina. [ORCID](https://orcid.org/0009-0007-7316-868X).

This collection concerns the exact-r variant of [Erdős Problem 13](https://www.erdosproblems.com/13), with repetitions permitted among strictly larger summands. It does not claim a new solution to the original two-summand problem (settled by Bedert), or to the general additive-error question addressed by Jordan's reported formal result.

## Publications

| Paper | Title | Preprint and materials |
| --- | --- | --- |
| 1 · 2026-12-02 | Sharp bounds and extremal configurations for divisible-sum-free sets in the upper half | [PDF](paper-1/Poletti-sharp-bounds.pdf) · [Zenodo DOI](https://doi.org/10.5281/zenodo.24760882) · [alphaXiv](https://www.alphaxiv.org/abs/2612.divisible-sum-free-extremal-configurations) · [Details](paper-1/) |
| 2 · 2026-12-04 | Effective density descent and eventual sharpness for large-arity divisibility sets | [PDF](paper-2/Poletti-density-descent-R4.pdf) · [Zenodo DOI](https://doi.org/10.5281/zenodo.24942002) · [alphaXiv](https://www.alphaxiv.org/abs/2612.large-arity-divisibility-density-descent) · [Reproducibility](paper-2/) |
| 3 · 2026-12-04 | Enumeration and analytic limits for near-extremal divisibility sets in the upper half | [PDF](paper-3/2612.near-extremal-divisibility-set-enumeration.pdf) · [Zenodo DOI](https://doi.org/10.5281/zenodo.24943248) · [alphaXiv](https://www.alphaxiv.org/abs/2612.near-extremal-divisibility-set-enumeration) · [LaTeX source](paper-3/Poletti-near-extremal-R7.tex) · [Details](paper-3/) |
| 4 · 2026-12-07 | Eventual sharpness for divisibility sets of intermediate arity | [PDF](paper-4/Poletti-intermediate-arity.pdf) · [Zenodo DOI](https://doi.org/10.5281/zenodo.24946919) · [alphaXiv](https://www.alphaxiv.org/abs/2612.intermediate-arity-divisibility-sets) · [Reproducibility](paper-4/) |

- **Paper 1:** sharp upper-half bounds, extremal configurations and stability for r ≥ 3. Included in the [Erdős Problems AI library](https://github.com/plasma-ai/erdos/tree/main/library/integer_sequences/poletti_2026_sharp_bounds_extremal_configurations_divisible_sum_free_sets_upper_half).
- **Paper 2:** eventual global sharpness for r ≥ 16, with an effective threshold; combines finite rational exclusion with density descent. Included in the [Erdős Problems AI library](https://github.com/plasma-ai/erdos/tree/main/library/integer_sequences/poletti_2026_effective_density_descent_eventual_sharpness_large_arity_divisibility_sets), which independently reproduced all 177 rational certificates.
- **Paper 3:** near-extremal enumeration, numerical semigroups and analytic counting limits.

- **Paper 4:** eventual exact sharpness for r = 13, 14, 15, with fixed-maximum stability and equality classification. [Manuscript source and frozen supplement](paper-4/). [Zenodo DOI](https://doi.org/10.5281/zenodo.24946919) · [alphaXiv](https://www.alphaxiv.org/abs/2612.intermediate-arity-divisibility-sets).

All four preprints are deposited in Zenodo and have registered version-specific DOIs. All four are listed as separate preprints in the author's ORCID record; Paper 4 was imported from DataCite.

## External evidence

Papers 1 and 2 have source entries in the independently maintained Erdős Problems AI library. For Paper 2, the project independently reproduced the 177 finite rational certificates. [Details, scope and public sources](EXTERNAL-EVIDENCE.md). No external assessment of Paper 4 is claimed.

## Archive and evidence

- [Result statements, dependencies and external evidence](RESULTS.md)
- [Frozen asset checksum manifest](ARCHIVE-SHA256SUMS)
- [Publication identifiers and archival status](PUBLICATIONS.md)
- [Reproducibility and release conventions](REPRODUCIBILITY.md)
- [Citation metadata](CITATION.cff) and [file-specific rights](RIGHTS.md)

## Reproduce Paper 2

The frozen bank and verifier identified by SHA-256 in the manuscript are provided in [paper-2/](paper-2/).

```sh
git clone https://github.com/PabloPoletti/Erdos-13.git
cd Erdos-13/paper-2
sha256sum -c SHA256SUMS
node verify-frozen149.mjs certificates149.json
```

The archived run used Node.js v22.23.5 and verified all **177** rational certificates (88 open cells and 89 singleton cuts). The [expected result](paper-2/verification-results.json) records the exact checks. No optimizer or external dependency is required. The computation verifies the finite component only; it does not automatically prove the full manuscript.

## Research status and scope

The articles are AI-assisted preprints. AI use is disclosed in the manuscripts. They have undergone AI-assisted mathematical and computational audits, not independent academic peer review. No complete Lean proof is claimed for these papers. Only released manuscripts and directly associated publication/reproducibility materials are included here.

## Citation and rights

See [BibTeX references](publications.bib). Cite the corresponding preprint and, when using the certificate files, the specific Git commit of this repository.

Paper 1 is available under CC BY 4.0 through Zenodo. The Paper 2 reproducibility supplement has file-specific open licenses: Apache-2.0 for the original verifier and CC-BY-4.0 for the original certificate data and verification results. See [the license notice](paper-2/LICENSES.md), which also covers the identical audited files at the pinned commit. The original published editions of Papers 2 and 3 and their identified manuscript sources are also CC BY 4.0. See [RIGHTS.md](RIGHTS.md) for the scope and exclusions; the original verifier remains Apache-2.0.
