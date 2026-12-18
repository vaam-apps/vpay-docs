---
title: "Flutter checkout plugin: status in this release"
description: What has been driven on which platform, by hand, against WireMock rails.
status: partial
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
  - docs/flows/mobile-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Status in this release

Part of [Flutter checkout plugin](/sdks/flutter).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Outcome logic: poll-never-URL, dismissal polls first, result mapping | <Status s="built" /> | pure-Dart unit tests (`just test-flutter`, MockClient) |
| Against a running vpay | <Status s="partial" /> | `just test-flutter-e2e`: real sessions, confirm and poll on the compose stack; the merchant's order read `paid` from its verified webhook |
| Native sheet on Android | <Status s="partial" /> | by hand on an emulator against the demo stack (2026-09-17): three MTN payments to `paid`, one Orange hand-off through the Custom Tab and back |
| iOS browser surface | <Status s="partial" /> | end to end on an iOS Simulator (2026-09-16); the native sheet was not run on iOS |
| macOS | <Status s="unproven" /> | compiled by nobody |
| Against a real rail | <Status s="unproven" /> | every stack it has met used WireMock rails |

More rows: [not built](/sdks/flutter-status-gaps).
