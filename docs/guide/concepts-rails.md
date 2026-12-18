---
title: Money and rails
description: Integer minor units, the one provider trait, and capabilities instead of provider codes.
status: partial
sources:
  - docs/flows/money.md
  - docs/flows/provider-port.md
skills:
  - vpay-payments
  - vpay-provider-adapters
---

# Money and rails

## Money is integer minor units

Every amount is an integer count of the currency's minor unit. No floating point is in the money path, and `clippy::float_arithmetic` is denied workspace-wide. XAF is **zero-decimal**: `amount: 5000, currency: "xaf"` means 5,000 FCFA, not 50.00, as in Stripe. One place converts an amount for a rail: `Money::to_provider_string`, with an integer twin, `Money::to_provider_minor`. Full page: [Money](/payments/money).

## The provider port

A rail is reached only through one trait, `ProviderAdapter`, in `backends/crates/vpay-provider`. The core owns the lifecycle, ledger, reconciliation and failure taxonomy. An adapter owns one rail's wire protocol and maps its failures into `FailureCode` and `ProviderError`. Providers are rows in a table, never enum variants ([ADR-0002](vpay:docs/adr/0002-provider-port.md)). Full page: [Provider port](/rails/provider-port).

Capabilities, not provider codes, steer the core: see [Capabilities](/guide/concepts-capabilities).
