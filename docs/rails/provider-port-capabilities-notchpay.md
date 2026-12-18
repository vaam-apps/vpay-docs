---
title: Notch Pay's capability firsts
description: The first Origin, Registered, PrepareThenSubmit and Signature rail, and method types.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
  - docs/rfc/0008-payment-method-routing.md
skills:
  - vpay-provider-adapters
---

# Notch Pay's capability firsts

Part of [Capabilities](/rails/provider-port-capabilities). `notchpay` is the first shipping rail to declare `Origin`, so the first where the core **refuses** a refund `destination` instead of demanding one. On an `Origin` rail the core hands the adapter the charge's `provider_txn_id`, so the refund can name the payment it unwinds. Its `refund` is still a declared token, so that arm moves no money.

It is also the first to declare `Registered`, `PrepareThenSubmit` and `Signature`, and the only one serving two method types. A `providers[].callbacks` block on a `PerRequest` rail refuses to boot, and so does `Registered` on a rail not declaring `delivers_callbacks`. `submit_steps` exists because Notch Pay names a payment by **its own** reference, issued only in its first answer; the core puts a commit between that call and the prompt ([crash safety](/payments/crash-safety-two-step#two-step-push-rails-notch-pay-commit-the-rail-s-reference-before-the-prompt)).

More: [the method type](/rails/provider-port-method-type).
