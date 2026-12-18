---
title: "SDKs"
description: The vpay SDK family, which one to reach for, and the parity rule that holds the merchant SDKs together.
status: partial
sources:
  - docs/sdks/README.md
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# SDKs

vpay has two kinds of client, and they hold different credentials.

- **Merchant SDKs** run on the merchant's server, hold the merchant's Ed25519 signing key, and call `/v1` with signed messages.
- **Payer-facing clients** run in a payer's browser or phone, hold only a publishable key and one intent's or session's `client_secret`, and call `/v1/browser`.

Keeping those apart is the point: a merchant credential on a payer's device is a credential that has left the merchant's control.

Agents working on any SDK should load [vpay-sdks](skill:vpay-sdks).

## Pages

- [The family](/sdks/family) and [which one do I need](/sdks/which)
- [The parity rule](/sdks/parity-rule) and [the parity matrix](/sdks/matrix)
- [Evidence against a running vpay](/sdks/live-evidence)
- [Routing by type](/sdks/routing-support), [status](/sdks/status)
