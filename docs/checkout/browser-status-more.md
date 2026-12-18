---
title: Browser checkout status, the rest
description: Popup, rate limiting and real rails.
status: partial
sources:
  - docs/runbooks/live-sandbox-test.md

skills:
  - vpay-checkout
---

# Browser checkout status, the rest

Part of [Browser checkout status in this release](/checkout/browser-status).

- **Popup mode.** <Status s="unproven" /> Stub windows only.
- **Rate limiting.** <Status s="not-built" /> An ingress requirement.
- **A real rail.** <Status s="partial" /> Every automated test uses WireMock. On 2026-09-15 the live-sandbox runbook drove `examples/checkout-browser` through an EUR MTN payment against MTN's real **sandbox**. No other real rail, no production.
