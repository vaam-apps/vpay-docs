---
title: "Authentication: known limitations"
description: What the token path does not do yet, recorded by the 2026-09-02 security review.
status: partial
sources:
  - docs/flows/merchant-auth/verification-and-limits.md
skills:
  - vpay-merchant-api
---

# Known limitations

Part of [Authentication](/api/authentication).

::: danger Read these before trusting this with money

- **The `jti` replay namespace is global, not per merchant.** A merchant whose library used a counter or timestamp as `jti` could collide with, or pre-spend, another merchant's values. Until that changes, `jti` **must** be a UUIDv4.
- **No rate limit on `/v1/oauth/token` or `/v1`.** It is left to the ingress, and nothing in the repository verifies the ingress does it.
- **The signing-key PEM is not zeroized** in memory.

:::

More: [Webhook verification, failure table and known limitations](vpay:docs/flows/merchant-auth/verification-and-limits.md).

## Go deeper

- [Merchant authentication: the token door](vpay:docs/flows/merchant-auth.md)
- [Raw HTTP, now over a sealing CLI](vpay:examples/merchant-curl/README.md)
- The SDKs, which seal: [Node.js](/sdks/nodejs), [Rust](/sdks/rust)
