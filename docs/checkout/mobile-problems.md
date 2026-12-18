---
title: "Mobile checkout: what can go wrong"
description: A deep link that never arrives, Chrome's first run, plain HTTP and pigeon.
status: partial
sources:
  - docs/flows/mobile-checkout.md
skills:
  - vpay-sdks
---

# What can go wrong {#what-can-go-wrong}

Part of [Mobile checkout](/checkout/mobile).

- **The deep link never arrives.** Expected today on every platform; the result still comes from the poll after the payer dismisses.
- **Chrome's first-run screen.** On an Android device where Chrome has not finished onboarding, a sign-in prompt can appear before the page loads. Not fixable from the plugin.
- **Plain HTTP.** `BrowserClient` refuses a non-`https` base URL unless the named `allowInsecureBaseUrl` opt-in is passed (for the demo stack only).
- **Regenerating the platform channel.** The pigeon-generated types are hand-edited to redact the session URL; `dart run pigeon` silently reverts them, and only the Dart copy has a test that notices.
