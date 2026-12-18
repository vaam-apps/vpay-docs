---
title: Notch Pay status in this release
description: What has met Notch Pay's sandbox and what met only WireMock.
status: partial
sources:
  - docs/reference/vpay-notchpay.md
  - docs/runbooks/notchpay-sandbox-test.md
skills:
  - vpay-notchpay
---

# Notch Pay status in this release

Part of [Notch Pay](/rails/notchpay).

Runs: [the Notch Pay sandbox runs](/rails/notchpay-status-runs).

- **Submit and status read.** <Status s="partial" /> Six sandbox payments (2026-10-21 and 22; MTN and Orange outcome numbers, `cm.mobile`, XAF): two succeeded, three failed with the mapped code, one short collection was refused. The conformance row is a WireMock stub.
- **Addressing by `trx.…`.** <Status s="partial" /> Met Notch Pay in all six runs.
- **A short collection is never a success.** <Status s="partial" /> Refused on eleven reads of a real answer. Escalation to `unresolved` since 2026-10-23 is proven against WireMock and Postgres only.

More: [the rest](/rails/notchpay-status-more).
More: [the unproven parts](/rails/notchpay-status-unproven), [callbacks and signatures](/rails/notchpay-status-callbacks).
