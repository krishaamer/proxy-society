# MISSING: organizational agency

**24 December 2026 revision:** verified production deployment of MISSING’s private company review persistence (`docs/releases/2026-10-25-company-review.md`, Vercel deployment `dpl_9L12QEVCf26bbYZPoxv7SWwCP8Fw`, Supabase migration `20261025120000_missing_work_reviews.sql`, and Edge Function `missing-work-reviews`) and incorporated the 11 November 2026 public-evidence counter-evidence screenings across 13 company groups (`docs/case-studies/2026-11-11/`). Updated trilingual public copy (`en`, `et`, `zh-TW`) in [app/missing-work.json](../../app/missing-work.json), eliminated duplicate boundary text in [ProjectCasePage](../../app/components/ProjectCasePage.tsx), localized cross-project links to **HAAM Jobs** and **Humanity’s Backlog**, and updated [protocol v0.2](../../research/missing-work/README.md). No external company pilot or organizational outcome is claimed.

**23 December 2026 publication revision:** recovered the unpublished November case into the current website (`app/missing-work.json`) alongside the [comparative labour research](../cases/algorithmic-work.md).

Status: active HAAM product and Proxy Society research case; trilingual public case (`en`, `et`, `zh-TW`) maintained in [app/missing-work.json](../../app/missing-work.json) and rendered by [ProjectCasePage](../../app/components/ProjectCasePage.tsx) and [MissingWorkResearch](../../app/components/MissingWorkResearch.tsx). Qualitative organizational pilot proposed; no external participant findings.

Product evidence: `krishaamer/missing.work` inspected through `2f766a8` (reconciling `0c26c10`, PRs #1–#3, `docs/COMPANY_REVIEW.md`, `docs/releases/2026-10-25-company-review.md`, `docs/case-studies/2026-11-11/`, and `docs/pitch/2026-11-16/pilot-brief.md`) together with live verification on `https://www.missing.work/`.

## The connection

Current website headline: **MISSING — How human purposes become accountable work.**

Current website summary: A HAAM product and Proxy Society research case examining how AI identifies potentially unowned responsibilities, and how people review, contest and authorize the resulting proposals.

HAAM remains the product home. Proxy Society provides the research programme on organizational agency: how intent survives delegation, whose interests a diagnosis represents, and who can contest or authorize a proposed responsibility.

## Two meanings of mandate

In MISSING, a generated mandate begins as a **proposed role brief**: candidate responsibilities, dependencies, and 90-day check-in criteria inferred from public evidence. Delegated **organizational authority** concerns who permits an action, for whose purpose, within what resource and decision limits, and with what route for correction or withdrawal.

The deployed `/review/[id]` workflow bridges part of the operational recording gap—preserving objective, corrections, disagreement, approval or *no intervention*, and 30-/90-day outcome checks in a private facilitator-held browser record—while keeping authority self-reported and multi-party deliberation human-governed.

## Public-evidence falsification before headcount

Between 11 and 16 November 2026, MISSING’s diagnostic method was tested against 13 company groups using public documentation, release notes, and employer-hosted role briefs (`docs/case-studies/2026-11-11/`):

- **Initial three-company set**: **Katana** surfaced a concrete post-sync stock-adjustment exception across product, implementation, support, and customer finance; **Scoro** narrowed from missing AI/customer leadership to how commercial assumptions in draft quotes hold up through delivery; **Modash** demonstrated counter-evidence falsifying a new role because datapoint quality, API customer outcomes, and refresh explanations already had explicit owners.
- **Batch 01 (ten company groups)**: Seven of ten screenings concluded *already recognized* or *insufficient public evidence* rather than proposing an extra role, leaving three bounded workflow handoff hypotheses for internal verification.

These public-evidence screenings demonstrate that falsification and *no new role* are central to the method, while confirming that public sources alone never establish missing internal ownership.

## Boundaries and evidence

- A gap in public evidence remains a hypothesis until people with internal context review it.
- A proposed role brief or recorded review draft does not authorize hiring or restructuring.
- Private review records (`/review/[id]`) are stored in separate RLS-protected tables behind a browser-held `HttpOnly` credential and never enter public analysis responses or model prompts.
- Public candidate output stops at archetypes and search briefs; HAAM’s private `people` relationship graph stays outside public routes.
- No external company trial, hiring outcome, or validated participant finding is claimed.

## Position among the field cases

- **HAAM Jobs** (`/projects/haam-jobs`) examines how an agent represents a person seeking work.
- **MISSING** (`/projects/missing-work`) examines how an agent proposes work an organization might need—and when existing ownership rules out new headcount.
- **Humanity’s Backlog** (`/projects/humanitys-backlog`) examines how public-interest work can be specified, verified, and fairly paid.
- Together with [comparative algorithmic-work research](../cases/algorithmic-work.md) and [Agent code](../cases/agent-code.md), they test who holds explanation, contestation, and mandate authority across modern work.

## Proposed pilot

Compare an ordinary human responsibility map with MISSING-assisted review on the same public snapshot before introducing internal context. Record human purposes and disagreements first, preserve the public diagnosis, collect internal corrections, and document acceptance, revision, rejection, deferral, or *no intervention*. Where work is accepted, name the accountable owner and authority limits, then check outcomes at 30 and 90 days against the agreed purpose.

See [research/missing-work/README.md](../../research/missing-work/README.md) for the full v0.2 protocol and evidence table.

## Routes

- English case: `/projects/missing-work`
- Estonian case: `/et/projects/missing-work`
- Traditional Chinese case: `/zh-tw/projects/missing-work`
- Product: [https://www.missing.work/](https://www.missing.work/)
