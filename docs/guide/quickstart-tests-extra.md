---
title: What just ci leaves out
description: The Tauri plugin's Rust half and the Helm chart recipes run by hand.
status: built
sources:
  - justfile
skills:
  - vpay-tooling
---

# What `just ci` leaves out

Part of [Run the tests](/guide/quickstart-tests).

The Tauri checkout plugin (`sdks/tauri/tauri-plugin-vpay-checkout`) is its own Cargo workspace, so `just ci` never compiles its Rust half. Its TypeScript half is reached by `pnpm -r` and is gated. Run `just test-tauri-rust`, `just clippy-tauri-rust` and `just check-tauri-mobile` by hand; none is in `just ci` or `just verify`. See [Tauri checkout](/checkout/tauri).

The Helm chart's two recipes are also outside `just ci`, because each needs a binary the workspace does not build:

- `just helm-check` needs `helm` and `kubeconform`, which fetches its schemas over the network.
- `just test-alert-rules`, new in v0.11.0, needs `helm` and `promtool`. It runs `promtool test rules` over a firing and a silent case for every alert the chart renders.

CI's `deploy (helm chart)` job runs both. See [Deployment](/operate/deployment).
