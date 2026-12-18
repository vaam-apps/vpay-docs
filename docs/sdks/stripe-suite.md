---
title: "Stripe compatibility: the compat suite"
description: How sdks/stripe-compat drives the official stripe package against a real stack.
status: partial
sources:
  - sdks/stripe-compat
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# `sdks/stripe-compat`: the official `stripe` package, against a real stack

Part of [Stripe compatibility](/sdks/stripe).

This suite takes the official `stripe` package, the one a merchant already has, and drives it through `createStripeHttpClient`. That seals every request and opens every answer ([Signed requests](/api/signed-requests)).

It runs against a real `vpay-server`, worker, Postgres, WireMock rails and a WireMock webhook receiver, out of process over TCP.

Until <Release /> it went through `createStripeAuthenticator`, a bearer-token hook deleted with the token.

![The compat suite, the official stripe package, the sealing httpClient, a real vpay-server and its worker](/images/sdks-stripe-suite.svg){.diagram}

```bash
just demo_port=18080 stripe-compat
```

That recipe generates the demo merchant's throwaway signing seed and vpay's response keys, brings the stack up and runs the suite. `just demo-down` tears it down.

Run by hand, it needs `VPAY_MERCHANT_SIGNING_SEED_PATH`, `VPAY_SERVER_KEY_CURRENT_PATH` and `VPAY_SERVER_KEY_NEXT_PATH`. What it covers: [the suite's files](/sdks/stripe-suite-files).
