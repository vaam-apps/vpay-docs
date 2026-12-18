---
title: The two locks on framing
description: The frame-ancestors header and the page's own origin check.
status: unproven
sources:
  - docs/flows/hosted-checkout/page-memory-and-protocols.md
skills:
  - vpay-checkout
---

# The two locks on framing

Part of [Embedded mode messages](/checkout/hosted-page-embedded). There are **two locks on framing**: the `frame-ancestors` header, computed server-side from the merchant's `checkout_origins` and failing closed to `'none'` four ways, and the page's own comparison of its framer against the same list. An empty `checkout_origins`, the default, means no site may frame the page. Origins must be spelled canonically (lower-case host, no default port) or boot refuses them.
