---
title: "Mobile checkout: what happens, in order"
description: From the session URL to a typed result, and the pre-flight and native sheet.
status: partial
sources:
  - docs/flows/mobile-checkout.md
skills:
  - vpay-sdks
---

# What happens, in order {#what-happens-in-order}

Part of [Mobile checkout](/checkout/mobile). Steps 3 and 4: [resolving](/checkout/mobile-flow-more).

```mermaid
sequenceDiagram
    autonumber
    participant S as Merchant server
    participant A as Merchant app
    participant K as vpay sheet (plugin)
    participant V as vpay API
    participant B as Payer's browser
    S->>V: POST /v1/checkout/sessions (merchant token)
    V-->>S: session url
    S-->>A: url
    A->>K: showVpayCheckoutSheet(sessionUrl, ...)
    K->>V: GET /v1/browser/checkout/sessions/{id} (pre-flight)
    V-->>K: intent id and its client_secret, rails, stop URLs
    alt push rail (MTN MoMo)
        K->>V: POST /v1/browser/payment_intents/{id}/confirm with msisdn
        Note over K: payer approves on the handset
    else redirect rail (Orange Money)
        K->>V: POST /v1/browser/payment_intents/{id}/confirm
        K->>B: open /c/{id}/redirect on the checkout origin
        B->>V: read the session, then the intent for the rail URL
        Note over B: payer pays on the rail's page, returns to /c/{id}/return
        Note over B: return page shows returning to the app, not an outcome
        B-->>K: payer dismisses the browser
    end
    loop poll with jitter, on a budget
        K->>V: GET /v1/browser/payment_intents/{id}
    end
    K-->>A: VpayCheckoutResult
    V-)S: signed webhook
```

1. **Pre-flight.** One session read before anything is shown. It buys the intent's polling credential, the session's own `success_url`/`cancel_url` (so the stop list is derived from the session, never configured by the app), the rails on offer, and a fail-fast on a bad or expired link. An `embedded` session is refused here with a typed error. So is a session secret whose id is empty or only dots: the client refuses it before any request, `start` answers `VpayCheckoutUnresolved`, and no dot segment can reach a `/v1/browser` path ([Flutter checkout plugin](/sdks/flutter-credentials)).
2. **Render natively.** The sheet is a Flutter widget tree driven by the rail spec the server sends: rail choice, the phone field, waiting, outcome. It is French by default (`VpayLocale.fr` / `.en`), carries the same 72 message keys as the web page, and can offer to remember the payer's number on the device (opt-in, 90 days, never a PIN).
