---
title: Status of routing and callbacks
description: Method-type routing, the Notch Pay signature check and unimplemented paths.
status: partial
sources:
  - docs/status/verification/2026-10-24-rail-on-v1.md
skills:
  - vpay-docs-status
---

# Status of routing and callbacks

Part of [Status in this release](/guide/status-release).

- **Routing by payment-method type** (<Status s="partial" />): Proven against WireMock and a real Postgres. The score has one provisional component and the SDKs cannot confirm by type. Since v0.13.0 a routed charge is refunded under its method type or its rail's code. Since v0.14.0 the intent names its charge's type and rail (`payment_method_details`); the decision record is on no `/v1` object.
- **Notch Pay callback signature** (<Status s="partial" />): Checked through vpay's route on stub deliveries. `Verified`, offline, on four real sandbox webhooks (2026-10-24); none reached a running vpay.
- **Declared unimplemented paths** (<Status s="partial" />): Two tokens, `orange_money::refund` and `notchpay::refund`, gate-checked in both directions.

The full record: [`docs/status.md`](vpay:docs/status.md). History: [`docs/status/`](vpay:docs/status/README.md). Agents load [vpay-docs-status](skill:vpay-docs-status). See also this site's [parity gate](/about/parity).
