---
title: The port's operations, callbacks and refunds
description: verify_callback, parse_destination, refund and account_holder_name.
status: partial
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md
skills:
  - vpay-provider-adapters
---

# The port's operations, callbacks and refunds

Part of [the port's operations](/rails/provider-port-operations).

- **`verify_callback`.** Optional, since v0.12.0. Handed the request's headers and **raw** body, the charge the identifiers matched and the rail's config, it answers whether the callback is the rail's: `Verified`, `VerifiedPrevious` (the previous signing secret matched), `Invalid`, `NotChecked`, `NoSecret` or `Unavailable`. A verdict, never an error. It decides **only** whether the charge's poll is pulled forward; even `Verified` moves no money. Defaults to `NotChecked`. Only `notchpay` overrides it ([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)).
- **`parse_destination`.** Optional. Reads the adapter's own `destination[<rail_code>][…]` sub-map from a refund request into a `RefundTarget`. The core strips the rail code and interprets nothing inside.
- **`refund`.** Optional, gated by `supports_refunds`. Answers `Refunded`, which carries `fee: Option<Money>` rather than a redirect URL. The default body is `ProviderError::Unsupported`.
- **`account_holder_name`.** Optional, gated by `supports_account_holder_lookup`. Defaults to `ProviderError::Unsupported`. See [account-holder lookup](/rails/account-holder-lookup).
