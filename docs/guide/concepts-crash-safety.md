---
title: Crash safety in brief
description: Never let a payer act on a transaction you cannot later name, enforced at two points.
status: partial
sources:
  - docs/flows/crash-safety.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
skills:
  - vpay-payments
---

# Crash safety in brief

The invariant: **never let a payer act on a transaction you cannot later name.** The two flow shapes enforce it at different moments, as the payer acts at different moments.

- **Push (MTN):** `requesttopay` answers `202` with an empty body, so the only id is the `X-Reference-Id` vpay sent. vpay **commits the reference before calling the rail**. A retry reuses it: a new reference charges a customer twice.
- **Redirect (Orange):** the payer cannot act until vpay hands over the payment URL. vpay **commits the `pay_token` before the redirect**. If the submit response is lost, no payment can have happened.
- **Notch Pay** (push) names a payment by its own reference, which exists only in its first answer. Since v0.11.0 vpay calls it in two steps, committing the reference after the first, which prompts nobody, and before the second, which prompts the payer.

The [attempt row](/guide/concepts-attempt-row) records what a rail answered.

Status: <Status s="partial" /> `SIGKILL` tests cover two of three MTN kill points, not Orange. Notch Pay is proven against WireMock and Postgres only. Full page: [Crash safety](/payments/crash-safety).
