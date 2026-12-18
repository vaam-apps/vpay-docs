---
title: Notch Pay callback register modes
description: ensure, check and off, and the sandbox profile.
status: unproven
sources:
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
skills:
  - vpay-notchpay
---

# Notch Pay callback register modes

Part of [Notch Pay callbacks](/rails/notchpay-callbacks). An explicit `register:` always wins ([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)):

- **`ensure`**: the worker's `ensure_callbacks` job keeps an endpoint there, at every worker start and hourly. `vpay-server callbacks ensure` runs the same pass by hand. A pass lists every endpoint, recognises vpay's by its description (the sandbox answers `"url": null` for every endpoint), creates one only when none exists, and never modifies or deletes anything. On the sandbox's evidence the endpoint it creates delivers nothing.
- **`check`**: the pass only lists and reports. A hand-registered endpoint must carry vpay's description, or the pass cannot see it.
- **`off`**: the pass skips the rail and counts nothing, so the alert `VpayCallbackEndpointUnconfirmed` cannot fire for it ([runbooks](/operate/runbooks-callbacks#callback-endpoints)), and `vpay-server callbacks ensure` prints `notchpay off off -`.

More: [the sandbox profile](/rails/notchpay-callbacks-sandbox).
