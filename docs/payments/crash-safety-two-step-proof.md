---
title: The submit row proves nobody was prompted
description: Why a submitting charge with no submit row was never prompted.
status: partial
sources:
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/flows/adapter-notchpay.md

skills:
  - vpay-reconciler
---

# The submit row proves nobody was prompted

Part of [Two-step push rails](/payments/crash-safety-two-step).

**The `submit` row is the proof that nobody was prompted.** Every build writes one before every submit call, and on a two-step rail only after the reference is committed. A `submitting` charge with no `submit` row was never prompted, on any build. A `prepare` row is never read as one.

Next: [two-step recovery](/payments/crash-safety-two-step-recovery).

Until v0.11.0 one `submit` made both calls, so a crash between prompt and commit stranded a prompted payer.
