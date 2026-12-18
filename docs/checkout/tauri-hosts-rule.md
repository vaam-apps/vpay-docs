---
title: "Tauri checkout: the hosts decide nothing"
description: Why the state machine is TypeScript and what a host may report.
status: partial
sources:
  - docs/adr/0023-tauri-checkout-plugin.md
skills:
  - vpay-sdks
---

# The hosts decide nothing

Part of [What it is made of](/checkout/tauri-pieces). Each host opens a window and later reports exactly **one** event, `dismissed` or `stopUrlReached`. That vocabulary has no `succeeded`, `canceled` or `failed` in it at all.

The state machine lives in TypeScript rather than Rust because the web has no Rust, and one tested implementation beats two (ADR-0023, T1). For the two API reads it reuses [`@vaam-apps/vpay-stripe-js`](/checkout/browser)'s client rather than writing a second one (T3).

So the package builds no `/v1/browser` path of its own: the client's refusal of a secret whose id is empty or only dots covers it, and the Rust, Kotlin and Swift hosts only open the URL they are given.
