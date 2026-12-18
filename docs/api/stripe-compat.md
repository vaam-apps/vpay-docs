---
title: "Stripe SDK compatibility"
description: How to drive vpay with the official stripe package through the sealing httpClient, and where each topic is written.
status: partial
sources:
  - docs/flows/stripe-sdk-compat.md
  - sdks/stripe-compat
skills:
  - vpay-sdks
  - vpay-merchant-api
---

# Stripe SDK compatibility

vpay's `/v1` object model, form encoding, error envelope and idempotency are Stripe's; its authentication is not. Since <Release /> every `/v1` call is a [signed message](/api/signed-requests) and every answer is one, so **the signature is the request body**.

The official `stripe` package (stripe-node) cannot do that by itself, but it accepts an arbitrary `config.httpClient`, the object that turns one outbound request into one response. `@vaam-apps/vpay-sdk/stripe` supplies one that seals each request and opens each answer.

The `authenticator` this page described in earlier releases could only add a header, so it was deleted with the bearer token it carried.

`sdks/stripe-compat` drives the real `stripe` package against a live compose stack, and CI runs it in the `e2e (compose)` job.

Agents working on the SDKs should load [vpay-sdks](skill:vpay-sdks).

Start with [the client](/api/stripe-compat-client).
