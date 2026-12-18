---
title: Decision on a two-step submit
description: ADR 0032 commits a rail-issued reference before the prompt.
status: partial
sources:
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/status/verification/2026-10-23-two-step-submit.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-conventions
---

# Decision on a two-step submit

[0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md): Accepted 2026-10-23. A rail that issues its own reference before prompting is called in two port calls, `prepare` then `submit`, with the reference committed between. Only `notchpay` declares it.

<Status s="partial" /> Built, and proven against WireMock and a real Postgres. A probe showed the sandbox keeps an initialized payment `pending` for at least an hour and completes it when a process sends the second call 300 s later. **vpay itself has never run the split against Notch Pay.**
