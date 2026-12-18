---
title: Embedded mode messages
description: vpay:resize, vpay:complete and vpay:redirect, with pinned origins.
status: partial
sources:
  - docs/flows/hosted-checkout/page-memory-and-protocols.md
skills:
  - vpay-checkout
---

# Embedded mode: messages

Part of [the hosted page](/checkout/hosted-page). The page talks to its framer with `postMessage`, and `event.origin` is checked on both sides against a pinned value. `'*'` appears nowhere as a target, and the parent never posts into the frame.

- **`vpay:resize`** (child to parent). The frame starts at `height: 0`, and the page reports its height.
- **`vpay:complete`** (child to parent). `{ session, status }`: the `cs_…` id, never a secret.
- **`vpay:redirect`** (child to parent). The frame is sandboxed without `allow-top-navigation`, so the parent navigates to the rail.

Next: [the two locks on framing](/checkout/hosted-page-locks).
