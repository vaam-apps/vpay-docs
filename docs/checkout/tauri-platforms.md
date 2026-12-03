---
title: "Tauri checkout: the flow and each platform"
description: What happens, in order, in a Tauri checkout, how it differs per platform, and what can go wrong.
status: partial
sources:
  - docs/flows/tauri-checkout.md
  - docs/adr/0023-tauri-checkout-plugin.md
  - sdks/tauri
  - docs/status/mobile-tauri-plugin.md
  - docs/status/verification/2026-09-22-tauri-plugin.md
  - examples/tauri-checkout
  - docs/sdks/parity.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Tauri checkout: the flow and each platform

Part of [Tauri checkout](/checkout/tauri).

## What happens, in order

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

1. **Parse.** `start` splits the URL into base, session id, publishable key and
   the session secret, which travels in the **fragment**. A URL without one is
   refused with no network call, and the URL never appears in the error.
2. **Pre-flight, once, before any window opens.** One session read buys the
   intent id, the intent's own `client_secret` (the polling credential, good for
   the intent's whole life), and the session's `success_url`/`cancel_url`, from
   which the stop rules are derived — the app configures no URLs. An
   `embedded` session is refused here.
3. **Show.** The host opens the window. The event callback is wired before
   `show` is awaited, so an event reported from inside `show` cannot be lost.
4. **One event**, then **poll**: 180 s at 2 s after a stop URL, 5 s at 1 s after
   a dismissal. A bare `requires_payment_method` keeps polling; only
   `succeeded`, `canceled`, or `requires_payment_method` with a
   `last_payment_error` is terminal.

The hosted page itself needed no change: it already runs top-level, with no
peer, in a Custom Tab, a Safari view or a desktop tab.

## Per platform

```mermaid
flowchart TD
    J["VpayCheckout.start(url)"] --> D{"defaultHost(): inside Tauri?"}
    D -->|"no"| W["webHost: window.open popup"]
    D -->|"yes"| T["tauriHost: invoke show and dismiss"]
    T --> R["Rust crate"]
    R --> AN["Android: Custom Tab, partial height requested"]
    R --> IO["iOS: SFSafariViewController, large detent"]
    R --> DE["Desktop: default browser via open::that_detached"]
    AN -->|"tab closed"| E["one dismissed event"]
    IO -->|"Done or swipe-away"| E
    W -->|"popup closed, checked every 500 ms"| E
    DE -.->|"no signal, only the app calling dismiss()"| E
    AN -.->|"App Link, wired, never fired"| SU["stopUrlReached"]
    IO -.->|"unreachable on tauri-v2.11.6"| SU
    E --> P["poll the intent"]
    SU --> P
```

| Host                          | Window                                                                   | Dismissal signal              | `stopUrlReached`                                    |
| ----------------------------- | ------------------------------------------------------------------------ | ----------------------------- | --------------------------------------------------- |
| Android                       | Custom Tab, **requested** partial (90 % height); the browser may decline | yes — the tab closing         | wired through an App Link, never fired              |
| iOS                           | `SFSafariViewController`, `.pageSheet` with a `.large()` detent          | yes — Done **and** swipe-away | **unreachable**                                     |
| Desktop (macOS/Windows/Linux) | the payer's default browser                                              | **none** — only `dismiss()`   | not implemented                                     |
| Plain browser (no Tauri)      | `window.open` popup, address bar visible                                 | yes — the popup's `closed`    | n/a — a cross-origin popup's location is unreadable |

- **Android** declares no `<intent-filter>` of its own, because a hostless
  `https` filter would claim every https URL on the device. For a deep-link
  return, the merchant declares one for their own verified host against
  `dev.vpay.tauri.checkout.VpayCheckoutAppLinkActivity` and serves an
  `assetlinks.json` there.
- **iOS cannot report `stopUrlReached` at all.** Tauri v2.11.6 gives a Swift
  plugin no app-delegate hook, and Tauri's own `deep-link` plugin ships no iOS
  code. Every iOS checkout therefore ends `dismissed` when the payer taps Done or
  swipes the sheet away — and because a dismissal polls before it answers, that
  is still correct, just slower. The iOS floor is 15.0.
- **Desktop has no dismissal signal, by decision.** Handing a URL to the default
  browser leaves the app no handle on the window, and a "the app regained
  focus" signal is not "the payer finished" (the Flutter macOS host shipped one
  and removed it). A desktop app that never calls `dismiss()` waits out the
  5-second budget and gets `pending`. Whether a desktop host should exist at all
  is one of ADR-0023's open questions.
- **The plain-browser popup** accepts a `vpay:complete` message only from its
  own origin **and** its own popup window, and reads no outcome off it.

## What can go wrong

- **The payer closes the sheet having paid** → a short poll → `succeeded`. This
  is the ordinary end of a successful payment on every host.
- **The payer closes it mid-payment** → the 5-second budget runs out →
  `pending`, never `canceled` unless the intent says so.
- **A stop URL arrives while the intent is still processing** → `pending` if it
  never settles; never `succeeded` off the URL.
- **The poll returns a different intent** than the pre-flight named →
  `unresolved`, never `succeeded`.
- **A bad, expired or mistyped link** → the pre-flight's uniform 404 →
  `unresolved`, before any window opens.
- **The host refuses to open a window** (no capability, popup blocked) →
  `unresolved` with `platform_window_failed`. The host's own message is never
  passed through, because it could quote the URL — and the URL's fragment is the
  session secret.
- **A host that resolves `show` and then never reports anything hangs `start`.**
  There is no stream-done signal on that seam. Named, not fixed.
- **Plain HTTP.** The constructor throws on an `http://` base URL unless you
  pass `allowInsecureBaseUrl: true` — for the demo stack only.
- **Chrome's first-run screen** on a fresh Android image can appear instead of
  the page. The payment never reaches vpay; force-stopping Chrome there answered
  `pending`, which is correct.
- **An unquoted `VITE_VPAY_SESSION_URL`** in the example app's `.env.local` is
  cut at the `#` by vite's dotenv parser, silently dropping the session secret.
  Quote it.
