---
title: Two-step push rails
description: Notch Pay commits the rail's reference between initialize and process.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
skills:
  - vpay-reconciler
---

# Commit the reference before the prompt {#two-step-push-rails-notch-pay-commit-the-rail-s-reference-before-the-prompt}

Part of [Crash safety](/payments/crash-safety). Since v0.11.0 ([ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md), accepted 2026-10-23) Notch Pay addresses a payment by its own `trx.…` reference, which exists only in the answer to its first call, initialize. Process, which prompts the payer, and the status read take that reference alone. Neither MTN's argument (the name is vpay's) nor Orange's (the way in is a URL) covers it: the way in is a USSD prompt from the second call.

Since v0.11.0 the rail declares `SubmitSteps::PrepareThenSubmit`, and the core makes two port calls with a commit between:

![Notch Pay: commit, then prompt](/images/payments-crash-safety-two-step.svg){.diagram}

1. Commit the charge `submitting` with its reference and `poll_charge` job.
2. Insert a `prepare` row; `prepare` is `POST /payments`. The `trx` reference returns; nobody is prompted.
3. Commit the `trx` reference with the `prepare` row answered. **The prompt is sent only after this commit.**
4. Insert a `submit` row; `submit` is `POST /payments/{trx}`. `202`: the payer is prompted.
5. Record the status code; the charge is `submitted`.

Next: [the proof](/payments/crash-safety-two-step-proof).
