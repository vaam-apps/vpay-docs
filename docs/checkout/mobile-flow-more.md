---
title: "Mobile checkout: resolving the outcome"
description: The browser hand-off for redirect rails, and the poll that answers.
status: partial
sources:
  - docs/flows/mobile-checkout.md
skills:
  - vpay-sdks
---

# Resolving the outcome

Part of [What happens, in order](/checkout/mobile-flow).

3. **Redirect rails hand off to a browser**: a partial (bottom-sheet) Custom Tab on Android, `SFSafariViewController` on iOS, the default browser on macOS, a `window.open` popup on web. The browser opens vpay's own `/c/{id}/redirect` page rather than the rail's raw URL, so a crafted link cannot become an open redirect, and the return page suppresses its own outcome so the payer sees it once, in the sheet.
4. **Resolve and answer** from the poll.

```mermaid
flowchart TD
    D["Confirm accepted, browser or sheet dismissed, or a stop URL reached"] --> P["Poll GET /v1/browser/payment_intents/{id}"]
    P -->|succeeded| S["VpayCheckoutSucceeded"]
    P -->|terminal failure| F["VpayCheckoutFailed"]
    P -->|canceled| C["VpayCheckoutCanceled"]
    P -->|budget spent, still moving| N["VpayCheckoutPending"]
    P -->|could not read| U["VpayCheckoutUnresolved"]
    L["Deep-link stop URL"] -.->|"unverified on every platform"| D
```
