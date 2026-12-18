---
title: Notch Pay is admitted under ADR-0031
description: The status read accepts a key Notch Pay calls public, so six conditions apply.
status: partial
sources:
  - docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md
skills:
  - vpay-notchpay
---

# Admitted under ADR-0031

Part of [Notch Pay](/rails/notchpay). [ADR-0029](/guide/decisions-routing)'s third hard rule refused an adapter to any provider whose status read accepts a publishable key. Notch Pay's `GET /payments/{reference}` is authenticated by the key Notch Pay itself calls **public**, so `notchpay` fails that rule as written. [ADR-0031](vpay:docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md) amended it on 2026-10-20 for every provider: such a read is admissible when the deployment keeps the key server-side and meets six conditions. vpay's provider matrix says so in those words, not "rule 3 passes".

1. **Every secret is sent on every call.** The client sends `X-Grant: <private_key>` on every request.
2. **Boot refuses a configuration without the secret.** `REQUIRED_RAIL_KEYS` requires `public_key` and `private_key`.

More: [conditions 3 to 6](/rails/notchpay-adr-0031-more).
