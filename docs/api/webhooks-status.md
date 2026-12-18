---
title: "Webhooks: status in this release"
description: What of webhooks is built, partial or not built.
status: partial
sources:
  - docs/flows/webhooks/events-api-and-recovery.md
skills:
  - vpay-webhooks
---

# Status in this release

Part of [Webhooks](/api/webhooks).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Event writers (13 of 15 types) | <Status s="built" /> | each written in its transition's transaction; real Postgres |
| Two-step outbox, fan-out isolation, abandon | <Status s="built" /> | container-backed worker tests, a five-pass abandonment |
| Signing, verified by Rust, Node and `stripe` | <Status s="built" /> | a header read from a WireMock journal, verified by all three |
| Types observed on a wire | <Status s="partial" /> | five types read back from a test receiver by 2026-09-11 |
| Egress guard | <Status s="partial" /> | unit and container cases; no deployment has refused a real endpoint |
| Replay, re-arming a failed event | <Status s="not-built" /> | manual SQL only; never observed reaching a receiver |
| Delivery to a real merchant endpoint | <Status s="not-built" /> | never happened |

`customer.updated` and `checkout.session.expired` were observed only as rows.

The full record, and the "What is not built" list every claim here sits inside, is [webhooks/events-api-and-recovery.md](vpay:docs/flows/webhooks/events-api-and-recovery.md).
