---
title: Notch Pay and routing in the journey
description: A push rail with a late reference, and choosing a rail by payer network.
status: partial
sources:
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/api/README.md
skills:
  - vpay
---

# Notch Pay and routing in the journey

Part of [Two rails](/guide/what-is-vpay-rails).

Notch Pay is a push rail: the payer approves a prompt on their handset, so it follows the MTN column. One point differs for crash safety: its reference exists only in its own answer, so vpay cannot save it before asking.

Since v0.11.0 vpay asks in two calls. The first creates the payment and prompts nobody. vpay commits the reference it returns, and only then the second call prompts the payer ([crash safety](/payments/crash-safety-other-rails#two-step-push-rails-notch-pay-commit-the-rail-s-reference-before-the-prompt)). Until v0.11.0 one call did both, and a crash between prompt and commit left a payment vpay could not read. vpay has run the split against WireMock only; Notch Pay's side was measured by the probe on 2026-10-23.

Next: [routing by payer network](/guide/what-is-vpay-routing).
