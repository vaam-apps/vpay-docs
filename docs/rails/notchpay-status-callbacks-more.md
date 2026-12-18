---
title: Notch Pay boot rules and signature check status
description: Tested in process and against WireMock; never through a running route.
status: partial
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md

skills:
  - vpay-notchpay
---

# Notch Pay boot rules and signature check status

Part of [Notch Pay callback status](/rails/notchpay-status-callbacks).

- **Boot rules and the exposure warning.** <Status s="built" /> Tested in process, by running the real binary on a Notch Pay fixture configuration, and logged at every sandbox boot by server and worker. The signing-secret rules are tested in process only.
- **Webhook signature check (RFC-0014).** <Status s="partial" /> Unit tests, the conformance case `a_forged_callback_is_refused_by_a_rail_that_checks` and `a_webhook_the_rail_did_not_sign_moves_nothing_and_a_signed_one_settles` against WireMock and a real Postgres, each guard mutation-checked. Offline, `Verified` on four real sandbox webhooks. Never through a running vpay's route.
