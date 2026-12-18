---
title: "Configuration: routing weights"
description: The optional routing block and how a weight ranks a rail.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/rfc/0008-payment-method-routing.md
skills:
  - vpay-ops
---

# Routing weights {#routing-weights}

Part of [Configuration: credentials and boot rules](/operate/configuration-credentials). An optional `routing:` block weighs each rail, per payment-method type, for the router that picks a rail when the payer chose a network ([the provider port](/rails/provider-port), [RFC-0008](vpay:docs/rfc/0008-payment-method-routing.md)):

```yaml
routing:
  weights:
    - rail: notchpay
      method_type: mtn_wallet # optional; without it the weight is the rail's for every type
      weight: 300 # 0 ..= 1000
```

The most specific entry wins: a rail and a type, then the rail alone, then `100`. With no block every rail weighs `100`, and the lower rail code breaks a tie. The weight is the only component of the score today, so the formula is called `provisional-1`. The estimated fee is the next component, and is not built; the completion rate is reported for an operator to turn into a weight here by hand, never scored automatically. A weight is not a switch: `0` ranks a rail last, never off, and `enabled: false` is how a rail is taken out.
