---
title: Status in this release
description: What the headline parts of vpay have shown.
status: partial
sources:
  - docs/status.md
skills:
  - vpay
---

# Status in this release

Part of [What is vpay](/guide/what-is-vpay).

- **End-to-end payment against stub rails** (<Status s="partial" />): `just demo` walks six payments on both rails. Every rail is a WireMock container.
- **MTN MoMo charge path** (<Status s="partial" />): Over seven EUR sandbox payments succeeded on 2026-09-15, on a test number; no money moved.
- **Orange Money** (<Status s="unproven" />): Wire calls proven against WireMock only. Never called.
- **Refunds** (<Status s="unproven" />): Routes exist. Nothing settles a `pending` refund; no rail has refunded anything.
- **A deployment** (<Status s="not-built" />): The Helm chart renders and is schema-validated. Cluster tests reported 2026-10-21; no result on record.

More: [Notch Pay](/guide/what-is-vpay-status-notchpay). See [What works today](/guide/status) and [`docs/status.md`](vpay:docs/status.md). Also [README.md](vpay:README.md), [AGENTS.md](vpay:AGENTS.md) and the [payment lifecycle flow](vpay:docs/flows/payment-lifecycle.md). The port and merchant authentication: [ADR-0002](vpay:docs/adr/0002-provider-port.md) and [ADR-0035](vpay:docs/adr/0035-v1-is-a-signed-message-not-a-token.md), which superseded [ADR-0010](vpay:docs/adr/0010-merchant-auth-private-key-jwt.md) for `/v1`. Agents load the [vpay](skill:vpay) skill first.
