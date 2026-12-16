# Independent message checks

17 December 2026 · Proposed protocol v1. [Working paper](../../writing/delegation/agent-check.md) · [Standalone stimulus](../../public/agent-check.html) · [Website](../../app/%28en%29/research/agent-check/page.tsx)

## Public demonstration

Open the HTML file locally, or visit /research/agent-check after release. Each start randomly draws one offer. The public route lets readers inspect the paper and replay. No public submissions, recruitment, automatic event reporting by the instrument or payment. A voluntary JSON download stays with its owner. Never treat self-selected downloads as a randomized sample.

## Proposed supervised study

Before recruitment obtain institutional review as applicable, finalize participant information and withdrawal terms, document incentives and register the frozen version and stopping rule. Recruit English-reading adults who used a shopping assistant in the past 90 days. Exclude prior exposure, study staff and repeat sessions before assignment. Use one participant per session. Screen and consent separately. Present the standalone file without showing the paper or hypotheses. Offer free withdrawal. No personal budget, hotel details or real messages.

Start with 12 separate comprehension interviews. Ask who sees the cap, what triggers the fee and whether review is free. Revise and version the instrument if fewer than 10 answer all three correctly. Never pool these interviews with the main study.

For the main study fix 400 randomized starts or 42 days, whichever comes first. Independent random bits at display assign A (fixed rule) or B (AI) and €1 or €5. Expect roughly 100 per cell. At equal allocation and 50% acceptance, the pooled main difference has standard error about 5 percentage points, giving about 80% power at a two-sided 5% level for 14 points by normal approximation. Missingness and imbalance reduce precision. No early efficacy stopping.

Log anonymous assignment and a random session code separately at display. Accept one first export per consenting session. Verify arm, fee, version, offer and decision against the session log. Count an interrupted session as exit. Honor withdrawal and remove its row, retaining only permitted aggregate counts. Store the consent key separately. Keep rows and downloads encrypted outside Git and delete within 30 days of aggregate verification. Do not retain IP addresses, names or contact data in analysis records.

## Analysis

Aggregate the session log into four JSON rows with unique (arm, feeEUR) pairs. Each row has nonnegative integer counts for accept, decline, skip and exit. Example shape for a single empty cell follows.

    {"arm":"A","feeEUR":1,"accept":0,"decline":0,"skip":0,"exit":0}

Run node research/agent-check/analyze.mjs counts.json locally. Run node --test research/agent-check/analyze.test.mjs for synthetic checks.

Primary outcome is stated acceptance among explicit decisions. Report each cell with Wilson 95% interval, then equally weighted B minus A in percentage points across fees. Use a two-sided 95% large-sample interval with independent cell variances. With fewer than 20 decisions or fewer than five of either outcome per cell, suppress the main interval and report descriptively. Secondary contrasts are €5 minus €1 within checker. Interaction is exploratory. Do not infer a maximum bid.

Calculate worst-case bounds by assigning all missing AI decisions to decline and all missing rule decisions to accept, then reverse. If missingness exceeds 10% in any cell or bounds span zero, describe directional claims as sensitive. Randomization alone cannot remove selection from differential exits. Publish aggregate counts and deviations even if inconclusive. The feasibility target is at least 90% explicit decisions in every cell. A paid follow-up requires a separate protocol.

Run node scripts/test-agent-check.mjs with Playwright and Chromium installed to exercise all twelve assignment and response combinations at 320px.
