---
title: "SDKs: the family"
description: The six SDK packages, what each runs on, and which one is not an SDK.
status: partial
sources:
  - docs/sdks/README.md
  - docs/flows/tauri-checkout.md
skills:
  - vpay-sdks
---

# The family

Part of [SDKs](/sdks/).

<!-- prettier-ignore -->
| Package | Runs on | Talks to | Page |
| --- | --- | --- | --- |
| `@vaam-apps/vpay-sdk` (`sdks/nodejs`) | merchant server (Node ≥ 22.11) | `/v1` | [Node.js](/sdks/nodejs) |
| `vpay-sdk` (`sdks/rust`) | merchant server (tokio) | `/v1` | [Rust](/sdks/rust) |
| `@vaam-apps/vpay-stripe-js` (`sdks/stripe-js`) | payer's browser | `/v1/browser` | [Stripe compatibility](/sdks/stripe) |
| `vpay_checkout_flutter` (`sdks/flutter/…`) | payer's Flutter app | `/v1/browser`, the hosted page | [Flutter](/sdks/flutter) |
| `@vaam-apps/vpay-tauri-checkout` + `tauri-plugin-vpay-checkout` | payer's Tauri v2 app, or a plain browser | `/v1/browser`, the hosted page | [Tauri checkout](/checkout/tauri) |
| `@vaam-apps/vpay-stripe-compat` (`sdks/stripe-compat`) | CI only: **not an SDK** | a live compose stack | [Stripe compatibility](/api/stripe-compat) |
