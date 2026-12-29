# Catalan Arc Atelier

A fictional geometric image studio and original interactive combinatorics portfolio. A dark violet editorial gallery introduces three independent line studies, then links to an actual bounded path completion lab. Declare eight symbolic positions as rise, fall or open. The lab counts every valid Dyck path consistent with those constraints and shows one deterministic complete witness. This is symbolic geometry, not real navigation or physical trajectories.

![Original nested geometric line study](site/art/cover.svg)

[Home](https://brajesh31-dev.github.io/catalan-arc-atelier/) · [Works](https://brajesh31-dev.github.io/catalan-arc-atelier/work.html) · [Path lab](https://brajesh31-dev.github.io/catalan-arc-atelier/bench.html) · [Notes](https://brajesh31-dev.github.io/catalan-arc-atelier/notes.html)

## Studio hierarchy

Home opens on a bold serif headline, original horizontal multi-path artwork and a clear lab invitation. Three numbered studies appear in Works: Crest, the high single peak; Return, alternating departures from the baseline; Gap, a visual metaphor for undecided positions. All are independently created illustrations and fictional process text, without imaginary clients, awards, credentials or offers. Notes explains the mathematical model, independent design reference and local-only privacy.

The visual system pairs deep violet ink, peach and pale lavender accents, generous captions, native typography and original vector marks. The public [Halden Framer listing](https://www.framer.com/marketplace/templates/halden/) informed only broad dark editorial image-led hierarchy; no copied layout, code, assets or proprietary motion. This static site is an independent work, not a Framer export or remix.

## Explore symbolic constraints

Choose U (rise), D (fall), or ? (open) independently at each of eight positions. A valid completed word contains four rises and four falls; starting at height0, each rise adds1 and each fall subtracts1. Every prefix stays nonnegative and final height equals0. The exact open-position count and number of compatible complete paths appear in the receipt. Contradictory constraints are legitimate study states with no completion. Apply accepts a changed draft; Undo restores prior applied snapshot; Reset returns to U??????D. History stores at most32 applied states in browser memory.

| Constraint | Open choices | Completions | First witness |
|---|---:|---:|---|
| U??????D | 6 | 14 | UUUUDDDD |
| ???????? | 8 | 14 | UUUUDDDD |
| UUUU???? | 4 | 1 | UUUUDDDD |
| D??????? | 7 | 0 | None |
| UDUDUDUD | 0 | 1 | UDUDUDUD |
| UUUD???? | 4 | 3 | UUUDUDDD |

The first and last steps must be rise and fall respectively in every nonempty valid path, so explicitly fixing those two does not reduce the fourteen possible completions. Four fixed rises force four falls. A fixed first fall is impossible; fully alternating rises and falls produce one completion. Three initial rises and a fall admit three distinct continuations. Words are ordered by the production U-before-D traversal, not alphabetical order.

## Exact bounded model

The recursion starts at position0, height0. At each open position try U then D, or try only the fixed symbol. Reject negative new height and heights exceeding the remaining number of steps, because they cannot return to0. At position8 retain only a zero-height word. This enumerates each complete constrained path exactly once. There are fourteen eight-step Dyck paths with all positions open, the fourth Catalan number. Store all compatible words in deterministic order and choose first as witness.

Independent oracle enumerates all256 eight-position binary words with U encoded0 and D encoded1. At each prefix compute height as twice the number of rises minus prefix length. Retain final zero and all nonnegative heights, then filter the catalog by each of the 3^8=6561 possible partial constraint words. Compare all solution arrays, counts, witness, blank count and exact prefix heights.

Actual SVG viewBox360×188 maps step i to x=24+39i and height h to y=151−30h. Draw exactly eight segments and nine vertices for a complete witness, with heavier strokes for explicitly fixed steps. Invalid completion count zero retains the baseline without pretend path. Applied and draft drawings use the same fixed coordinates. Text table lists every complete word and actual peak height.

## Run and verify

Serve site directory over HTTP; runtime has no dependencies. Node24 npm test verifies every bounded constraint word with independent binary catalog and prefix-count oracle, exact path coordinates and transaction behavior. Hosted browser checks actual home-to-lab navigation and all canonical pages, exact SVG line endpoints, fixed vs generated stroke class, native keyboard/select/touch, draft isolation, impossible and fully fixed paths, all presets, Apply/Undo/Reset, four widths×two motion states, strict viewport overflow/local table and custom404/errors. Actual hosted verification is recorded below.

Primary source: MIT mathematics [18.212 Catalan numbers lecture](https://math.mit.edu/~apost/courses/18.212_2025/davit/davit_18.212_lec_01.pdf), factual Dyck path and Catalan count concept. All examples independently derived, original artwork and source. No operational systems, real location, tracking, accounts, contacts, storage, external runtime or audio.

[Model](docs/MODEL.md) · [Design](docs/DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md) · [Security](SECURITY.md) · [Contribution](CONTRIBUTING.md) · [Notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified live checkpoint — 2026-12-29

[Source commit 73d7c57](https://github.com/brajesh31-dev/catalan-arc-atelier/commit/73d7c577df7185f5b6ce2be9e45f60c334cf33f8) matched all 33 frozen files (40,301 bytes). [Pages verify and deployment](https://github.com/brajesh31-dev/catalan-arc-atelier/actions/runs/52585793095) and [CodeQL](https://github.com/brajesh31-dev/catalan-arc-atelier/actions/runs/52585793101) succeeded. Hosted Node passed three tests, including all 6,561 partial constraints; the Chromium job exited successfully after eight width/motion journeys. CodeQL logged 4/4 HTML files, 4/4 JavaScript files and 2/2 Actions files scanned, with both result uploads successful. Separately, an independent exhaustive check of the uploaded source verified 186,283 assertions: all 256 binary words, 14 valid paths, all 6,561 constraints, 157,464 single-position model edits, exact heights/coordinates and bounded history.

Directly on the live lab the opening constraint showed six open positions, 14 solutions, first UUUUDDDD and 14 actual table rows. The nine SVG vertices were (24,151), (63,121), (102,91), (141,61), (180,31), (219,61), (258,91), (297,121), (336,151), with only the first and last segments marked fixed. Drafting an impossible first fall left the applied diagram intact; applying it produced zero completions and no witness vertices. Tall crest gave one completion, alternating gave one, three rises/fall gave three (first UUUDUDDD). Undo and Reset restored the prior and opening states. All-open displayed 14; changing the first native select to fall changed only the draft to zero. Four canonical pages and the custom 404 rendered, and the four displayed original artwork images loaded. No page-origin console error or horizontal overflow during the checked live flow. About/homepage, 16 topics, Discussions, main-only and enabled malware alerts were confirmed after publication; code, dependency, malware and secret alert lists displayed zero open entries, and no open pull requests or issues. This describes a verified checkpoint, not a general security guarantee or evidence of real-world route suitability.
