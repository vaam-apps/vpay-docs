---
title: What the demo proves
description: What a green demo shows, and what it does not.
status: partial
sources:
  - docs/runbooks/demo/what-it-proves.md
skills:
  - vpay-tooling
---

# What the demo proves

Part of [Run it locally](/guide/quickstart).

**It proves:**

- A signed call works end to end, and an unsigned one is refused.
- Both flow shapes, and the exact failure code for each failing outcome.
- The API response and the stored row agree.
- Settlement is the worker asking the rail over HTTP.
- The webhook a merchant receives verifies with `vpay_sdk::webhooks::verify`.

**It does not prove:**

- That MTN or Orange work.
- That a payer can complete Orange's hosted page: the URL is printed, never clicked.
- That vpay's checkout page or the shop works: the demo opens neither.
- That a rail can call vpay back: no stub calls the callback route.
- Anything about a deployment. It is not a CI gate.

After the walkthrough: [the shop and the dashboard](/guide/quickstart-after).
