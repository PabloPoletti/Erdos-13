# Reproducibility and release conventions

This is an author's publication repository, not a mirror of the Erdős Problems
AI corpus. The following conventions are adopted to make editions easy to
archive and examine. They are informed by the external
[contribution guide](https://github.com/plasma-ai/erdos/blob/8d1fd1a4767369ef7be7df3bc669039acae9577e/CONTRIBUTING.md)
and [verification rules](https://github.com/plasma-ai/erdos/blob/8d1fd1a4767369ef7be7df3bc669039acae9577e/docs/verification.md);
they do not constitute approval or a verification tier from that project.

For each published paper retain:

1. The exact edition, public publication URL, citation and version/date.
2. A file-specific open-license notice; preserve third-party terms.
3. A checksum manifest identifying frozen PDFs, sources and any proof-bearing
   computational inputs. Never silently replace audited bytes.
4. A precise statement of the result, hypotheses, dependencies and the proof
   component that computation checks. Distinguish numerical examples from
   load-bearing certificates.
5. If computation is load-bearing, the frozen input, executable verifier,
   dependency versions, exact arithmetic where applicable, reproduction
   command and expected output. Report the coverage argument and its limits;
   independent checkers should be written from the mathematical specification,
   not simply copied from the author's implementation.
6. An explicit distinction between author checks, isolated adversarial
   review, external computation, peer review and whole-statement kernel
   verification. Record AI use and never assign an unsupported tier.
7. When offering a PDF for inclusion in an external library, supply a faithful
   full Markdown transcription where required, separately from author summaries
   and source files. A LaTeX source is useful but is not automatically a
   verified PDF transcription.

## Current archive

Run from the repository root:

```sh
sha256sum -c ARCHIVE-SHA256SUMS
cd paper-2
sha256sum -c SHA256SUMS
node verify-frozen149.mjs certificates149.json
```

The first command checks the locally held frozen assets only. The second and
third reproduce the finite component of Paper 2. The expected output is
[verification-results.json](paper-2/verification-results.json).
Node.js v22.23.5 was used in the archived run. Paper 1 and Paper 3 have no
load-bearing certificate bank.

Paper 1 has an existing transcription in the external library (see its card).
Paper 2 has a PDF and its complete LaTeX source here; a separately checked
PDF-faithful Markdown transcription is not yet included. Paper 3's authoritative
PDF is now permanently archived in [Zenodo](https://doi.org/10.5281/zenodo.24943248) as well as
linked from alphaXiv. The local R7 LaTeX is identified by checksum; the local PDF mirror matches the Zenodo checksum. See [PDF archival evidence](paper-3/PDF-ARCHIVE.md) for the alphaXiv comparison.
Do not describe either omission as complete archival reproduction.

Future publications should follow this checklist before any request for external
review. This file does not announce or license any unpublished work.
