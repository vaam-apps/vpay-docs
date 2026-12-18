---
title: "Signed requests: status in this release"
description: What of the signed transport is built, partial, unproven or not built.
status: partial
sources:
  - docs/flows/signed-transport.md
  - docs/status/backend.md
skills:
  - vpay-merchant-api
---

# Status in this release

Part of [Signed requests](/api/signed-requests).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| The layer on `/v1`, the coarse `401`, the replay cache | <Status s="built" /> | `signed_transport.rs`, 7 cases against a real Postgres and the shipping router; five `vpay-db` nonce cases, a ten-way race among them |
| Both SDKs seal and open | <Status s="built" /> | `sdks/rust/tests/signing.rs` against the real layer (11 cases); the Node SDK's 218 cases in nine files |
| `auth.methods` and a token beside the signature | <Status s="partial" /> | unit, fixture and router tests (17 router cases, 20 refusal fixtures) |
| The compose stack, the SDKs' live suites, the Helm render | <Status s="unproven" /> | not run where the change was written; no measured run on record |
| A token mode in either SDK | <Status s="not-built" /> | VPA-6 |
| A refund destination's second, Authorization-key signature | <Status s="not-built" /> | designed for money intents; not part of this transport |
| A real merchant, or a deployment, sealing calls | <Status s="not-built" /> | no run outside a test process is on record |
