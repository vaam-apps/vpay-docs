---
title: "Flutter checkout plugin: how a result is reached"
description: The confirming and polling states and the result each leads to.
status: built
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# How a result is reached

Part of [The five outcomes](/sdks/flutter-results).

![Confirming, polling, and the five results](/images/sdks-flutter-states.svg){.diagram}

The plugin confirms the intent first. If it could not confirm or read, the result is `VpayCheckoutUnresolved`. If the confirm is accepted it polls, and the result follows what the intent does.
