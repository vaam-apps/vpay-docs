---
title: Where the lifecycle sequences have run
description: WireMock in CI, MTN and Notch Pay sandboxes, never Orange.
status: partial
sources:
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-payments
---

# Where the lifecycle sequences have run

Part of [Payment lifecycle](/payments/lifecycle).

::: warning Mostly stubs
Both sequences run end to end in CI against WireMock hosts answering as vpay's documents say the rails answer. Against a real rail, the push sequence made over seven successful **sandbox** payments at MTN, on a test number that settles automatically.

It also took six test-mode payments through Notch Pay's **sandbox** on 2026-10-21 and 22: two succeeded, three failed with the mapped code, and one read `complete` for less than its amount was refused and still `pending` when its 15-minute run ended.

Those runs used the one-call build. Since v0.11.0 Notch Pay's push is two port calls with a commit between ([crash safety](/payments/crash-safety-two-step#two-step-push-rails-notch-pay-commit-the-rail-s-reference-before-the-prompt)), run against WireMock only. Notch Pay's sandbox answered the same two calls as the split expects when vpay's probe made them on 2026-10-23 ([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)).

The redirect sequence has never met Orange. No webhook has reached a merchant endpoint outside the vpay repository.
:::
