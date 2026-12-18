---
title: "Runbooks: callback endpoints, fixing it"
description: Reading the pass, and missing, drifted and locked.
status: partial
sources:
  - docs/runbooks/callback-endpoints.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
skills:
  - vpay-ops
---

# Fixing a callback endpoint

Part of [Callback endpoints](/operate/runbooks-callbacks).

- Read the pass's log line, or run it read-only: `vpay-server callbacks ensure --check` prints one line per rail and exits non-zero for `missing`, `locked` or `failed`.
- `missing` under `register: check` means vpay may not create the endpoint: set `ensure`, or register it by hand with **vpay's description**, because Notch Pay lists every endpoint with `"url": null` and vpay recognises its endpoint by description only. On Notch Pay prefer the hand-made one: in the sandbox an endpoint created through the API, as `ensure` does, delivered nothing, while one registered in the dashboard delivered (2026-10-24).
- `drifted` means vpay's endpoint lacks one of the five payment events: delete it in Notch Pay's dashboard and let the next `ensure` pass create a correct one, because vpay never modifies or deletes an endpoint. `locked` for three hours means something holds the advisory lock `vpaycbk`.
