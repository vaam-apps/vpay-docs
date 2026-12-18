---
title: "Signed requests: status detail"
description: What of the signed transport is built, partial, unproven or not built.
status: partial
sources:
  - docs/flows/signed-transport.md
  - docs/status/backend.md
skills:
  - vpay-merchant-api
---

# Status detail

Part of [Status in this release](/api/signed-status).

## What the evidence is

- `signed_transport.rs`: every route refuses unsigned, a replay runs the handler once, a disabled client is refused, a wrong pinned key refuses the answer.
- `sealer.test.ts` runs against a verifier built from cratestack's own server envelope.
- The round trips for a token are CI's `signed_transport.rs` and `merchant_token_flow.rs`, edited in that change and only compiled where it was written.
- vpay names CI's `e2e` and `helm` jobs as the evidence for the compose stack and the Helm render.

The full record is [signed-transport.md § Status](vpay:docs/flows/signed-transport.md#status) and [status/backend.md](vpay:docs/status/backend.md).

## Go deeper

- [The signed `/v1` transport](vpay:docs/flows/signed-transport.md)
- [ADR-0037: authentication methods are deployment configuration](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md)
- [The envelope module, for contributors](vpay:docs/reference/vpay-api/envelope.md)
- [The bearer-token handshake](/api/authentication), [the Node SDK](/sdks/nodejs), [the Rust SDK](/sdks/rust)
- Skills: [vpay-merchant-api](skill:vpay-merchant-api), [vpay-sdks](skill:vpay-sdks)
