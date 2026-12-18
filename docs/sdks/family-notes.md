---
title: "SDKs: the compat suite and the Tauri plugin"
description: What sdks/stripe-compat is, and where the Tauri plugin stands.
status: partial
sources:
  - docs/sdks/README.md
  - docs/flows/tauri-checkout.md
skills:
  - vpay-sdks
---

# The compat suite and the Tauri plugin

Part of [The family](/sdks/family).

`sdks/stripe-compat` ships nothing. It is evidence: the official `stripe` Node package, driven through the Node SDK's sealing `httpClient` against a real `vpay-server`, to prove that a Stripe-shaped integration works.

It gets no row in the parity matrix, because it proves claims rather than making its own.

## The Tauri plugin

The Tauri plugin is the newest payer surface: a Rust crate and a guest-JS package that open vpay's hosted page in the payer's own browser from a Tauri v2 app, with a `window.open` popup when the same code runs outside Tauri.

Neither half is on a registry. The npm install line in its README is written down for the day it is published and 404s today, so it is consumed from a checkout of the vpay repository.
