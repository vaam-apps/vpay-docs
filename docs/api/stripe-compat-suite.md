---
title: "Stripe compatibility: what the suite proves"
description: What sdks/stripe-compat covers, and what it does not.
status: partial
sources:
  - sdks/stripe-compat
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# What the suite proves

Part of [Stripe SDK compatibility](/api/stripe-compat).

`sdks/stripe-compat` runs the real `stripe@22.6.1` package, out of process over TCP, against a real `vpay-server`, Postgres, worker, WireMock rails and a WireMock webhook receiver.

Its setup **fails** the run if no stack answers or the merchant's first call does not complete, so it cannot skip.

## It covers

- create, retrieve, cursor paging including `autoPagingToArray`, cancel, confirm to `processing` and a poll to `succeeded`;
- a delivered webhook verified with `stripe.webhooks.constructEvent` and refused for a tampered body and a wrong secret;
- the request-id mirror, and ignored `Stripe-Version`/`Stripe-Account`;
- `expand` through stripe-node's own encoding;
- the error classes with `err.requestId`, and each refused money-moving field naming itself;
- the `409`'s `stripe-should-retry: false`, idempotent replay and a changed body under the same key;
- a refused signature, and the unknown-operation and over-limit refusals, each answered once.

What it does not prove: [not proven](/api/stripe-compat-unproven).
