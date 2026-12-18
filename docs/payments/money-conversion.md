---
title: The single conversion point
description: One function renders an amount for a rail, in two encodings.
status: built
sources:
  - backends/crates/vpay-core/src/money.rs
skills:
  - vpay-payments
---

# The single conversion point

Part of [Money](/payments/money). Exactly one conversion renders an amount for a provider, in two encodings, both on `Money` in [`vpay-core/src/money.rs`](vpay:backends/crates/vpay-core/src/money.rs):

```rust
Money::to_provider_string()   // "5000", "50.00"
Money::to_provider_minor()    // the same amount as an integer count of minor units
```

- `to_provider_string` reads the exponent from the **currency**. The exponent belongs to the currency everywhere, never to a deployment, environment or config row.
- `to_provider_minor` reads no exponent: it returns the integer already stored.

Neither scales anything. The rails disagree on the wire: Orange Money's body takes `"amount": 5000` as a JSON number, MTN's takes the string form. Sending minor units to a rail expecting major units is a 100× error nothing downstream can detect, so each adapter uses the encoding its rail's documentation names.

Worked examples, pinned by the tests `xaf_renders_the_same_digits_in_both_encodings` and `eur_pads_the_fractional_part`:

- XAF, exponent 0, stored `5000`: string `5000`, minor `5000`, read as 5,000 FCFA.
- EUR, exponent 2, stored `5000`: string `50.00`, minor `5000`, read as €50.00.

The frontend mirrors the rule in `@vpay/api-client`'s `formatAmount`, covered by the same cases.
