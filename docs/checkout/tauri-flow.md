---
title: "Tauri checkout: what happens, in order"
description: The steps from a session URL to a result kind.
status: partial
sources:
  - docs/flows/tauri-checkout.md
skills:
  - vpay-sdks
---

# What happens, in order {#what-happens-in-order}

Part of [Tauri checkout: the flow and each platform](/checkout/tauri-platforms).

```mermaid
sequenceDiagram
    autonumber
    participant S as Merchant server
    participant A as Merchant app
    participant J as VpayCheckout (guest-JS)
    participant H as Host (Kotlin, Swift, Rust or popup)
    participant B as Payer's browser (hosted page)
    participant V as vpay API
    S->>V: POST /v1/checkout/sessions (secret key, ui_mode hosted)
    V-->>S: session url
    S-->>A: url
    A->>J: start(url)
    J->>J: parse, refuse a url with no fragment
    J->>V: GET /v1/browser/checkout/sessions/{cs_id} (pre-flight)
    V-->>J: intent id, its client_secret, ui_mode, success and cancel urls
    J->>H: show(url, stopUrls, allowInsecureUrl, onEvent)
    H->>B: open the hosted page
    Note over B: payer pays on vpay's own page
    B-->>H: payer closes the window
    H-->>J: exactly one event, dismissed or stopUrlReached
    loop until terminal, on a budget
        J->>V: GET /v1/browser/payment_intents/{id}
    end
    J-->>A: result kind
    V-)S: signed webhook
```

1. **Parse.** `start` splits the URL into base, session id, publishable key and the session secret, which travels in the **fragment**. A URL without one is refused with no network call, and the URL never appears in the error.
2. **Pre-flight, once, before any window opens.** One session read buys the intent id, the intent's own `client_secret` (the polling credential, good for the intent's whole life), and the session's `success_url`/`cancel_url`, from which the stop rules are derived. The app configures no URLs. An `embedded` session is refused here.
3. **Show.** The host opens the window. The event callback is wired before `show` is awaited, so an event reported from inside `show` cannot be lost.
4. **One event**, then **poll**: 180 s at 2 s after a stop URL, 5 s at 1 s after a dismissal. A bare `requires_payment_method` keeps polling; only `succeeded`, `canceled`, or `requires_payment_method` with a `last_payment_error` is terminal.

The hosted page itself needed no change: it already runs top-level, with no peer, in a Custom Tab, a Safari view or a desktop tab.
