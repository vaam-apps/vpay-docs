---
title: The 409 and the lost prompt answer
description: A leftover payment at Notch Pay, and why a lost prompt is not re-sent.
status: partial
sources:
  - docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md

skills:
  - vpay-reconciler
---

# The 409 and the lost prompt answer

Part of [Two-step recovery](/payments/crash-safety-two-step-recovery).

The `409` in the first row means an earlier `prepare` created the payment on Notch Pay and lost its answer. Since nobody was prompted, the charge fails `provider_unavailable` through the path a declined resubmit takes, and the payer can try again on a new charge. The leftover payment expires at Notch Pay. Until then anyone holding the merchant's public key could process it: the exposure [ADR-0031](vpay:docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md) accepts.

**A lost prompt answer is not re-prompted.** In the third row the read decides. If the prompt never reached Notch Pay the read says `pending`, and the charge waits for its expiry and fails `payer_timeout`: one payer's wait, no money. A prompt minutes later would reach a payer who has left.
