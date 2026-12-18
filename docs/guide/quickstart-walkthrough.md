---
title: The demo walkthrough
description: The six steps examples/merchant-demo runs against the stack.
status: partial
sources:
  - docs/runbooks/demo/what-it-proves.md
  - examples/README.md
skills:
  - vpay-tooling
---

# The demo walkthrough

Part of [Run it locally](/guide/quickstart). `examples/merchant-demo` is a Rust program on the real merchant SDK.

1. A **signed read**, a COSE_Sign1 message under the merchant's key. The SDK opens the sealed answer.
2. The same path with a **bearer token and no signature**. It is refused: the overlay permits no merchant token.
3. The same path with **no signature at all**. vpay answers its coarse unsigned `401`, the same bytes whatever the cause.
4. **Six payments**, each created, read back, confirmed, settled by the worker, its webhook read from the receiver's journal and verified with the SDK. See [the six payments](/guide/quickstart-payments).
5. One hosted and one embedded Checkout Session, read back. With no browser, both stay `open`.
6. `GET /v1/account_holders`: the three answers to a name lookup.

**Every outcome is chosen at the rail stub.** MTN's outcome follows the payer's MSISDN and Orange's follows the amount. The MSISDNs `237600000ce0`, `237600000f01` and `237600000f02` are **not phone numbers**: their last three characters are a hex code the stub reads. Nothing rewrites stored state to force an outcome.

Demo payments are in XAF on both rails, in the overlay only. **MTN's real sandbox rejects XAF**, so `config/application.yml` keeps `mtn_momo` on `EUR`.

Next: [what the demo proves](/guide/quickstart-proves).
