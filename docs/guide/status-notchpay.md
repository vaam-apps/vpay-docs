---
title: Status of the Notch Pay adapter
description: What the notchpay adapter has proven, in the sandbox and against WireMock.
status: partial
sources:
  - docs/status/providers.md
skills:
  - vpay-docs-status
---

# Status of the Notch Pay adapter

Part of [What works today](/guide/status). <Status s="partial" /> New in v0.9.0, admitted under ADR-0031.

- Wire calls are proven against WireMock.
- Since 2026-10-21 the charge path is also proven against Notch Pay's real sandbox: six test-mode payments over two days, two succeeded, three failed with the mapped code, one short collection was refused.
- Since v0.11.0 its push is two calls with a commit between.
- Since v0.12.0 the payer's network picks the channel (`cm.mtn` or `cm.orange`), a number from the other network is `invalid_payer`, vpay leaves the account's webhook endpoints alone unless configured to register one, and a callback's signature is checked where the Hash Key is configured. vpay has run all of that against WireMock only.
- `notchpay::refund` is a `NotImplemented` token.
- No webhook from Notch Pay has reached a running vpay. Four reached a dashboard-registered capture endpoint on 2026-10-24 and verified offline.
- No live key or production call exists. Every boot logs its public-key exposure.

Detail: [status/providers.md](vpay:docs/status/providers.md).
