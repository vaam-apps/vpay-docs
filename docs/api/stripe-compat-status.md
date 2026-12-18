---
title: "Stripe compatibility: status"
description: What of the Stripe compatibility is built, partial, unproven or not built.
status: partial
sources:
  - sdks/stripe-compat
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# Status in this release

Part of [Stripe SDK compatibility](/api/stripe-compat).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| The sealing `createStripeHttpClient` | <Status s="built" /> | `stripe-http-client.test.ts` (19 cases) against a verifier built from cratestack's own server envelope |
| stripe-node through it, against a live stack | <Status s="partial" /> | runs in CI's `e2e (compose)`; the 25 cases, 0 skipped, are from 2026-09-03 through the deleted authenticator |
| Webhook verification with `constructEvent` | <Status s="built" /> | `webhooks.compat.test.ts`, over bytes read from the receiver's journal |
| Refunds and events through stripe-node | <Status s="unproven" /> | routes served; no compat case calls them |
| A server-rendered Stripe-shaped `413` | <Status s="not-built" /> | the client translates the sealed `413` |
| Rust (`async-stripe`) glue | <Status s="not-built" /> | scoped as a follow-up |
| Against a real rail | <Status s="not-built" /> | every rail in the suite is WireMock |
