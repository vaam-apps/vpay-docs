---
title: Orange Money
description: vpay's redirect rail, reconstructed from public sources, and never called.
status: unproven
sources:
  - docs/flows/adapter-orange-money.md
  - docs/reference/rails.md
skills:
  - vpay-orange-money
  - vpay-provider-adapters
---

# Orange Money

Orange Money Cameroun is vpay's **redirect** rail: vpay obtains a payment page from Orange and the payer's browser is sent there to finish. The adapter implements three wire calls (a token, a payment request and a status query), all **reconstructed** from Orange Developer's public overview and several community SDKs, because Orange's full specification sits behind a signed merchant agreement.

::: danger Orange has never been called
Every Orange behaviour here has been exercised only against a `wiremock/wiremock` stub vpay wrote from the same reconstruction as the adapter. `orange_money::refund` is `ProviderError::NotImplemented`.
:::

Agents load [vpay-orange-money](skill:vpay-orange-money).

- [Why a redirect rail is still safe](/rails/orange-money-safe)
- [The redirect payment](/rails/orange-money-redirect), [routing](/rails/orange-money-routing)
- [The three calls](/rails/orange-money-calls), [notes](/rails/orange-money-calls-notes)
- [Status mapping](/rails/orange-money-status-mapping), [the payer window](/rails/orange-money-payer-window), [what it cannot say](/rails/orange-money-failures)
- [Refunds](/rails/orange-money-refunds)
- [What is unverified](/rails/orange-money-unverified), [the callback questions](/rails/orange-money-callback-questions)
- [Status](/rails/orange-money-status)
