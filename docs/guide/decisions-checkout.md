---
title: Decisions on checkout plugins
description: ADRs 0021 and 0023.
status: partial
sources:
  - docs/adr/0021-flutter-checkout-plugin.md
  - docs/adr/0023-tauri-checkout-plugin.md
skills:
  - vpay-conventions
---

# Decisions on checkout plugins

Part of [Architecture decisions](/guide/decisions).

- [0021](vpay:docs/adr/0021-flutter-checkout-plugin.md) **A Flutter checkout plugin.** Accepted. `vpay_checkout_flutter` shows the hosted page in a native window and polls `GET /v1/browser/payment_intents/{id}`. It never reads the outcome off a URL.
- [0023](vpay:docs/adr/0023-tauri-checkout-plugin.md) **A Tauri v2 checkout plugin.** **Proposed.** `tauri-plugin-vpay-checkout` carries 0021 over unchanged: one guest-JS state machine drives Android, iOS, desktop and plain-browser hosts, and the outcome comes only from the poll. The implementing agent took its seven decisions, and four questions are left to the maintainer. The plugin exists: see [Tauri checkout](/checkout/tauri).
