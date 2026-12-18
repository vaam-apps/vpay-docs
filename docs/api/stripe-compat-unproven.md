---
title: "Stripe compatibility: not proven"
description: What the Stripe compatibility suite does not prove.
status: partial
sources:
  - sdks/stripe-compat
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# Not proven

Part of [What the suite proves](/api/stripe-compat-suite).

**Not proven:**

- the `stripe-should-retry: true` direction (provoking an in-flight key deterministically would need a test double in a shipping process);
- the `502` re-POST;
- `stripe.refunds.*` and `stripe.events.list()` through stripe-node: the routes exist, but no case drives them;
- anything about a real rail: the `succeeded` the suite polls to is a WireMock mapping answering `SUCCESSFUL`, driven through the real worker and settlement;
- delivery to a real endpoint: the receiver is WireMock too;
- any `stripe` release other than `22.6.1`.
