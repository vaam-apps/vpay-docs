---
title: "Flutter checkout plugin: poll, never trust a URL"
description: Why the plugin decides an outcome only from GET /v1/browser/payment_intents/{id}.
status: built
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# The rule it exists for: poll, never trust a URL

Part of [Flutter checkout plugin](/sdks/flutter).

The merchant controls `success_url`. A plugin that reported success because a window navigated there would report a payment it never verified. That is exactly the "plausible success nobody earned" failure vpay's own rules name first.

So the outcome comes only from `GET /v1/browser/payment_intents/{id}`, authenticated with the publishable key and the intent's own `client_secret`.

That read outlives the session, which is what makes polling after the window closes possible at all.

![The merchant app, server, plugin and vpay: the plugin polls, the webhook is what to fulfil from](/images/sdks-flutter-poll.svg){.diagram}
