---
title: "Mobile checkout: status in this release"
description: Not published, not in CI, and the Dart and Android parts.
status: partial
sources:
  - docs/status/mobile-flutter-plugin.md
skills:
  - vpay-sdks
---

# Status in this release {#status-in-this-release}

Part of [Mobile checkout](/checkout/mobile). More: [the other platforms](/checkout/mobile-status-more).

::: warning Not published, not in CI
The plugin is consumed by `path:` dependency; its README says "not published yet". None of its recipes (`just install-flutter`, `analyze-flutter`, `test-flutter`, `test-flutter-e2e`) is in `just ci`; every count vpay quotes for it is a human running them by hand. Every rail behind every run has been a WireMock stub.
:::

- **Dart core (client, reducers, results, redaction)** <Status s="built" />: `flutter test` green with 0 skipped, run by hand; not in CI.
- **Dart core against a running vpay** <Status s="partial" />: `just test-flutter-e2e`: real session, confirm, poll, uniform 404, `checkout_session_expired`. WireMock rail.
- **Native sheet on Android** <Status s="partial" />: driven by hand on an emulator against the demo stack: three MTN payments to `paid`, one Orange hand-off, one dismissal that never fabricated `canceled`.
- **Redirect leg via `/c/{id}/redirect`** <Status s="unproven" />: unit and stub-server cases only; nobody has driven it end to end.
