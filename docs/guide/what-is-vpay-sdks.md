---
title: The SDKs and payer-device plugins
description: Merchant SDKs, the browser client and the plugins for the payer device.
status: partial
sources:
  - README.md

skills:
  - vpay
---

# The SDKs and payer-device plugins

Part of [the repository](/guide/what-is-vpay-repository).

- **Merchant SDKs.** `sdks/rust` (`vpay-sdk`) and `sdks/nodejs` (`@vaam-apps/vpay-sdk`) share one capability matrix and seal every call through one implementation. See [SDKs](/sdks/).
- **Browser client and compatibility.** `sdks/stripe-js` (`@vaam-apps/vpay-stripe-js`) serves a payer's page. `sdks/stripe-compat` drives the official `stripe` package against a live stack.
- **Payer-device plugins.** `sdks/flutter` and `sdks/tauri` (since 2026-09-22) open the hosted page on the payer's device and learn the outcome by polling, never by reading a URL. **Neither is built or tested by `just ci`**, apart from the Tauri plugin's TypeScript half. See [Mobile checkout](/checkout/mobile) and [Tauri checkout](/checkout/tauri).

Most of `sdks/nodejs`'s own tests answer themselves through a `node:http` stub. Two live suites, `invoices.live.test.ts` and `refunds.live.test.ts`, drive a real `vpay-server`, and CI's `e2e` job runs them.
