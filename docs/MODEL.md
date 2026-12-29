# Eight-step constrained Dyck paths

State exactly eight symbols U,D,?. U height+1, D height−1. Recurse through positions from height0, try U then D if permitted, prune negative height or height larger than remaining steps; accept only final0. Count all compatible complete words, first is deterministic witness or null. Open count exact. All-open has14 completions.

Independent oracle enumerates256 complete binary words, computes heights by prefix rise counts (2×rises−length), filters nonnegative and final0 to14 path catalog. Exhaust all6561 partial words and compare arrays/count/witness/open count and actual prefix height sequence. SVG projection x24+39i,y151−30h for 9 vertices and8 segments. Thick fixed vs thin generated strokes. No witness draws baseline alone. Draft/apply/undo/reset history32.
