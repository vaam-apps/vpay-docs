---
title: "Tauri checkout: what can go wrong"
description: How a Tauri checkout ends when the payer or the host misbehaves.
status: partial
sources:
  - docs/flows/tauri-checkout.md
skills:
  - vpay-sdks
---

# What can go wrong {#what-can-go-wrong}

Part of [Tauri checkout: the flow and each platform](/checkout/tauri-platforms). More: [the rest](/checkout/tauri-problems-more).

- **The payer closes the sheet having paid** → a short poll → `succeeded`. This is the ordinary end of a successful payment on every host.
- **The payer closes it mid-payment** → the 5-second budget runs out → `pending`, never `canceled` unless the intent says so.
- **A stop URL arrives while the intent is still processing** → `pending` if it never settles; never `succeeded` off the URL.
- **The poll returns a different intent** than the pre-flight named → `unresolved`, never `succeeded`.
- **A bad, expired or mistyped link** → the pre-flight's uniform 404 → `unresolved`, before any window opens.
- **The host refuses to open a window** (no capability, popup blocked) → `unresolved` with `platform_window_failed`. The host's own message is never passed through, because it could quote the URL, and the URL's fragment is the session secret.
