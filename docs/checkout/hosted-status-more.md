---
title: Hosted checkout status, the rest
description: Popup, page memory, rate limiting, CSP and Kubernetes.
status: unproven
sources:
  - docs/flows/hosted-checkout/page-memory-and-protocols.md
skills:
  - vpay-checkout
---

# Hosted checkout status, the rest

Part of [status](/checkout/hosted-status).

- **Popup mode.** <Status s="unproven" /> Unit cases against stub windows. No test opens a real popup.
- **Page memory.** <Status s="unproven" /> Driven against a hand-written IndexedDB stub. No real browser's IndexedDB observed.
- **Rate limiting on the browser surface.** <Status s="not-built" /> Must be done at the ingress. Nothing in vpay enforces or checks it.
- **Content policy beyond `frame-ancestors`.** <Status s="not-built" /> No `script-src` or `default-src`: a stated gap.
- **Running in Kubernetes.** <Status s="not-built" /> The chart templates it (`checkout.enabled`, off by default) and supplies no ConfigMap for the YAML. No pod has run it.
