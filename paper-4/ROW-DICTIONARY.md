# Paper 4 v1.0 — weighted-row dictionary and endpoint clarification

Author-supplied clarification to the frozen release of *Eventual sharpness for divisibility sets of intermediate arity* (DOI 10.5281/zenodo.24946919). This note documents the existing rows and computation; it does not change a theorem, certificate, verifier, or released PDF.

## 1. Scope and column convention

The three weighted r=13 banks are `certificates153_scan.json` (38 records), `rebuild154_13.json` (6 records), and `certificates155_13.json` (81 records), in [release-supplement/r13](release-supplement/r13/). The total is 125. This dictionary follows the manuscript's section “Additional finite rows for r=13” and the frozen [verifier](release-supplement/verify-r13-frozen.mjs).

For each parameter cell with endpoints p_lo and p_hi let m = floor(p_lo)-1, s = 1/13 + 1/E, E = 439400, rho = 219693/236600, and tau = 1/1000000. Use the manuscript's zero-based stratum numbering (singletons first, excluding phase 1, then open bands). A column is (l,h), where l is a stratum and h belongs to {0,1} union the nonnegative visit caps H_lj for 1 <= j < m. Its nonnegative variable w_lh is normalized residue mass. Let d_j(l,h) = 1 if H_lj < h and 0 otherwise. The strict comparison is essential: equality does not force a visit to be missing.

Every row is in the form sum_(l,h) A_(l,h) w_lh <= b.

## 2. Serialized row names

| Name | Column coefficient A_(l,h) | Right-hand side b |
|---|---|---|
| massMax | 1 | 1 |
| massMin (supported by verifier) | -1 | -rho |
| bandL | indicator(l = L) | q_L = maximum phase-band width at the two parameter endpoints divided by s, plus 10^-8 |
| suffixK | sum_(j=1)^K d_j(l,h) - (K+1) | tau p_hi - (K+1) rho |
| graphG | max(0,G-h) | G^2/2 |
| tangentG (supported by verifier) | G-h | G^2/2 |
| extI_J_S_H | indicator(l in Y and h <= H) - indicator(l in T) | H |
| mixed (B154 only) | indicator(l = 9) for branch holes, or indicator(l = 13) for branch empty | ((p_hi-15)/3 - q)/s + 10^-7 for holes; 0 for empty |

L, K, I, J are integer indices, S is +1 (serialized as 1) or -1, and G, H are exact rational numbers encoded as integers or numerator/denominator. The name's suffix is parsed literally, e.g. graph93/100. In suffixK, 1 <= K < m. The graph and tangent rows follow the stop-loss inequality; the suffix row is the manuscript's suffix inequality after moving the total-mass term to the left.

### Extreme arcs (B155)

Let L_0,...,L_(v-1) be the ordered affine phase endpoints, with L_0 = 0 and L_(v-1) = 1. The lifted arc begins at L_I and ends at L_J if J < v, or at 1 + L_(J-v+1) otherwise; W is the difference of these endpoint lines. Require 0 <= I < v-1 and I < J < I+v-1. Y is the set of source strata wholly contained in this lifted arc, allowing a shift by 0 or 1; containment must hold at both parameter endpoints. T overcounts target strata with a nonempty intersection at any parameter in the closed cell with [p-W,p) mod 1 for S=1, or (p,p+W] mod 1 for S=-1. Intersections with open strata use strict endpoint inequalities; singletons use the appropriate weak and strict inequalities for the half-open label arc. Include only positive arc width in the feasibility check. The extreme member argument in the manuscript gives mass(Y with rounded level <= H) <= H + mass(T). This is the ext row, including any overlap through the difference of the two indicators.

### Mixed row (B154)

Let w_-=(p_lo-15)/3, w_+=(p_hi-15)/3, y_-=p_lo-15, y_+=(p_hi-14)/3, and R_0=p_hi/(10^6 r E). The frozen q equals min(12/1000, w_- - (1-3 y_-)/10 - 1/10000). The verifier checks all five physical inequalities displayed in the manuscript, the reflected bands 9 and 13, the branch, and the exact stored cap. The holes branch is the cap on band 9 derived from H_X > a q; the empty branch sets band 13's mass to zero. These two branches are exhaustive and each of the three closed cells has both records.

## 3. Checking the dual margin

For positive stored weights y, compute each coefficient of y^T A and the weighted RHS y^T b in exact rational arithmetic. Since w >= 0 and sum w <= 1, the lower bound on y^T A w is min(0, min_(l,h)(y^T A)_(l,h)). A strictly positive difference between that lower bound and y^T b is a contradiction. The verifier checks equality with the stored gap, not merely positivity.

## 4. Clarification to page 6 (A2 arrangement)

The phrase “crossings of the endpoint lines” means **all pairwise crossings among the affine endpoint lines for the ten visits, together with the horizontal lines 1, g_1 and g_2**. Include the relative-phase endpoints 0 and 1 and every crossing strictly inside (0,1); identical or parallel lines need no additional crossing. In particular, crossings between lines associated with different visits must not be omitted. This is exactly the arrangement implemented by `combinations(lines, 2)` in [check_a2.py](release-supplement/check_a2.py). On every resulting interval the clipped visit caps have fixed order, so the rank costs are affine there before taking their minimum. The existing 64-subinterval chord check is unchanged.

The frozen version 1.0 files and SHA256SUMS are deliberately unmodified. This note is outside that manifest.
