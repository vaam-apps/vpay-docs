---
title: "Rust SDK: what its tests talk to"
description: What the crate's tests run against, and that TLS is unproven.
status: partial
sources:
  - sdks/rust
skills:
  - vpay-sdks
---

# What its tests talk to

Part of [Rust SDK](/sdks/rust).

- **Most of the crate's tests run against `wiremock`**: a real local HTTP server, so the SDK's transport and encoding run unchanged, but a stub answers.
- **The signature is checked against the real layer.** `tests/signing.rs` drives the SDK against cratestack's real `EnvelopeLayer` (11 cases): an unknown key, a replay, a wrong pinned key and a wrong audience are each refused, and a refused call is never retried. A workspace test fails if the vendored operation table drifts from `vpay-wire`'s.
- **Against a real router and Postgres:** `signed_transport.rs`, `payment_intents.rs`, `webhooks.rs` and `refunds.rs` in `backends/tests/integration`.
- **Against the compose stack:** `tests/live_invoices.rs` and `tests/live_refunds.rs`, behind the `live-stack` feature and run by `just sdk-live`. They fail rather than skip without a stack. They were not run where the sealing change was written, and CI's `e2e` job is their evidence. Rails are WireMock throughout.
- **Not proven: TLS.** Nothing in the repository serves TLS, so certificate verification against the vendored roots is exercised by no test.
