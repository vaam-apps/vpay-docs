---
title: "Flutter checkout plugin: what is not built"
description: Deep links, a CI gate and payment_method_details are not built in the plugin.
status: not-built
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Not built

Part of [Status in this release](/sdks/flutter-status).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Deep-link return (App Links, Universal Links) | <Status s="not-built" /> | wired, never driven; needs a merchant-hosted origin |
| CI gate | <Status s="not-built" /> | no Flutter recipe is in `just ci` |
| `payment_method_details` on the polled intent (v0.14.0) | <Status s="not-built" /> | the plugin's models read the thirteen keys they name and ignore this one; no Dart toolchain was available to add it |

Every walk on the previous page was driven by a human, not by a gate, and against WireMock rails.

The parity matrix still carries a ⛔ dated 2026-09-16 saying the revised Android surface had only been compiled. The hand walk recorded in [docs/flows/mobile-checkout.md](vpay:docs/flows/mobile-checkout.md#status) is from the next day.
