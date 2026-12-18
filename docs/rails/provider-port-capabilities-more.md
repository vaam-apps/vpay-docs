---
title: Capabilities, continued
description: refund_destination, callback_url_mode, submit_steps, method_types and callback_check.
status: built
sources:
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
skills:
  - vpay-provider-adapters
---

# Capabilities, continued

Part of [Capabilities](/rails/provider-port-capabilities). Values: `mtn_momo`, `orange_money`, `notchpay`.

- **`refund_destination`**: `Required`, `Required`, `Origin`. Whether a refund needs an explicit payee. Read by the refund route.
- **`callback_url_mode`**: `PerRequest`, `PerRequest`, `Registered`. Whether the rail is told its callback URL on every submit, or holds it registered with the account, where the worker keeps it only when the rail's registration is on (since v0.11.0; `off` by default on `notchpay` since v0.12.0).
- **`submit_steps`**: `One`, `One`, `PrepareThenSubmit`. Whether a charge is one call that prompts, or `prepare` then `submit` with the rail's reference committed between (since v0.11.0).
- **`method_types`**: `mtn_wallet`, `orange_wallet`, both. Which payment-method types the rail serves. The router's eligibility filter reads this alone. Boot refuses an enabled rail that serves none (since v0.12.0).
- **`callback_check`**: `None`, `None`, `Signature`. What vpay's adapter checks on a callback: `None`, `Signature`, or `BodyToken` (a per-payment body token no adapter declares yet). Boot reads it to decide whether a missing signing secret refuses a livemode deployment, and refuses a signing setting on a rail that checks none (since v0.12.0).
