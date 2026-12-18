---
title: MTN sandbox and production values
description: base_url, target_environment and currency per environment.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md
skills:
  - vpay-mtn-momo
---

# MTN sandbox and production values

Part of [the sandbox testing](/rails/mtn-momo-sandbox).

- **`base_url`.** Sandbox: `https://sandbox.momodeveloper.mtn.com` (called 2026-09-15). Cameroon production: `https://proxy.momoapi.mtn.com`, to confirm.
- **`target_environment`.** Sandbox: `sandbox` (called 2026-09-15). Production: `mtncameroon`, to confirm.
- **`currency`.** Sandbox: EUR only. Production: XAF.
