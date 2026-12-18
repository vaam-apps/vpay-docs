---
title: What would make it an MVP
description: Eight conditions, two met. The first four.
status: partial
sources:
  - docs/status/mvp.md
  - docs/status/backend.md
skills:
  - vpay-docs-status
---

# What would make it an MVP

Part of [Sandbox evidence](/guide/status-evidence). vpay keeps eight conditions it must meet before calling itself an MVP. Two are met. Items 2, 3, 4, 5 and 8 remain open: beyond the MTN and Notch Pay sandbox testing, rail evidence is stub-based and every webhook receiver has been a stub. Sandbox payments to test numbers do not prove them: no money moved, and Orange has never been called.

- **1 Schema and migrations, with the `one_charge_per_intent` unique index** (<Status s="built" />): The index exists, and a test proves the database rejects a second charge.
- **2 Both adapters making real HTTP calls and passing the shared conformance suite** (<Status s="unproven" />): The literal words are met, with no `#[ignore]`s. Every case talks to a WireMock container, and Orange has never been called.
- **3 The job loop, poll ladder and reconciler, with crash tests** (<Status s="partial" />): Built and tested, with real `SIGKILL` tests for two of three kill points. One is simulated, and the rail is a stub.
- **4 `/v1/payment_intents` create and confirm, form-encoded, idempotent, authenticated** (<Status s="partial" />): Works end to end and the worker settles it. The rail is a stub.

Next: [conditions 5 to 8](/guide/status-mvp-more).
