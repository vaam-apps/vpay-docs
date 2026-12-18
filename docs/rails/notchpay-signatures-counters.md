---
title: Notch Pay verdict answers and counters
description: The same 202 for every verdict, counted per verdict.
status: partial
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md

skills:
  - vpay-notchpay
---

# Notch Pay verdict answers and counters

Part of [Notch Pay webhook signatures](/rails/notchpay-signatures).

Every answer is the same `202`, as for a reference no charge holds: a different one would tell a caller the charge exists. Each verdict is counted on `vpay_provider_callbacks_total{provider="notchpay",verdict}`. A `verified_previous` count says the previous secret is still in use, so a rotation can end when it stops. A steady `invalid` with no `verified` beside it usually means the Hash Key was rotated in the dashboard and not in the Secret. No header value, body byte or secret is logged. A passing webhook is still only a hint: the authenticated read moves money.
