---
title: "Configuration: refusals, checkout and workers"
description: Checkout origins and the worker concurrency cap.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# Refusals: checkout and workers

Part of [Rules that refuse to boot](/operate/configuration-refusals).

- **`checkout.public_base_url` is a well-formed origin, `https://` under `livemode`.** Every payer link is built on it.
- **`checkout_origins` entries are canonical origins, no duplicates across merchants.** They become `frame-ancestors`; a non-canonical spelling would be dropped silently.
- **`--worker-concurrency` ≤ 5 (worker only).** Half the 10-connection pool; see [Crash safety](/payments/crash-safety).
