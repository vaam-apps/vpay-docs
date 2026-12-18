---
title: Who vpay is for
description: What vpay offers a merchant developer, an operator and a contributor.
status: built
sources:
  - AGENTS.md
  - docs/adr/0002-provider-port.md
skills:
  - vpay
---

# Who vpay is for

Part of [What is vpay](/guide/what-is-vpay).

| Reader                   | What vpay offers                                                                                                                                                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A merchant developer** | A Stripe-shaped `/v1` API (PaymentIntents, Checkout Sessions, Customers, Invoices, Events, Refunds), two merchant SDKs, a browser client and a hosted payment page.                           |
| **An operator**          | One static binary in a `FROM scratch` image, configured entirely by YAML in git ([ADR-0003](vpay:docs/adr/0003-yaml-configuration.md)), with a dashboard that observes and never administers. |
| **A contributor**        | A repository that enforces its own honesty rules with build gates, so what it says about itself stays checkable.                                                                              |

Its [rules](/guide/what-is-vpay-rules) are checked by build gates.
