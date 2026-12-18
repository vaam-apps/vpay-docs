---
title: Decision on a server-side status key
description: ADR 0031 admits Notch Pay, and what the sandbox has shown.
status: partial
sources:
  - docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
skills:
  - vpay-conventions
---

# Decision on a server-side status key

[0031](vpay:docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md): Accepted, amends 0029. A key the provider calls public is admissible when the deployment holds it server-side, every secret is sent on every call, boot refuses a config without it, and the exposure is documented and logged at boot. It admits `notchpay`.

<Status s="partial" /> Six sandbox payments: two succeeded, three failed with the mapped code, and one read as paid short was never counted. Production is untried. No Notch Pay webhook was received. The sandbox answered `403` to a refund. The written question to Notch Pay is unanswered.

Next: [the two-step submit](/guide/decisions-two-step).
