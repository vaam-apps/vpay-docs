---
title: What the MTN sandbox proved
description: Proven against MTN's real sandbox, and not proven.
status: partial
sources:
  - docs/status/verification/2026-09-15.md
skills:
  - vpay-mtn-momo
---

# What the MTN sandbox proved

Part of [the sandbox testing](/rails/mtn-momo-sandbox).

**Proven against MTN's real sandbox:**

- The Collections token mint (JSON grant).
- `submit` to `requesttopay`, accepted.
- `query_status` observing success; intent `succeeded`.
- The sandbox `base_url` and `target_environment: sandbox`.
- EUR as the sandbox currency (it rejects XAF).

**Not proven:**

- Any MTN **production** call. The production `base_url` and `target_environment` are unconfirmed.
- Any real payer: the test MSISDN auto-settles, no handset was prompted, no money moved.
- Any decline or failure code.
- The account-holder lookup against the real sandbox.
- Disbursements, token or transfer: never called.
- The callback reaching vpay, and whether it is a `POST` or a `PUT`. The 401, re-mint path.

::: tip WireMock steering numbers are not real payers
The demo and conformance stubs key scenarios on documentation MSISDNs: `237600000100` settles, `237600000101` is `insufficient_funds`, `237600000102` is `payer_timeout`, `237600000103` is `payer_declined`. They mean nothing to MTN's sandbox, where you use `46733123454`.
:::
