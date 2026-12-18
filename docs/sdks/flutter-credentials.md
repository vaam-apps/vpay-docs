---
title: "Flutter checkout plugin: credentials on the device"
description: What the plugin holds on the device, and how it redacts it.
status: built
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Credentials on the device

Part of [Flutter checkout plugin](/sdks/flutter).

The plugin never holds a merchant token, private key or `Authorization` header. It holds only a publishable key and one session's short-lived credentials, read out of the `url` your server returned.

Every type holding a session URL or secret overrides `toString()` to redact it, and a test asserts `lib/` contains no logging call.

One fragile spot the README spells out: the pigeon-generated channel types are **hand-edited** to redact, and regenerating them silently reverts all four copies. Only the Dart one is caught by a test.

`BrowserClient` refuses a non-`https` base URL unless you pass `allowInsecureBaseUrl: true`, which is needed for the plain-HTTP demo stack only.

More: [refused secrets](/sdks/flutter-secrets).
