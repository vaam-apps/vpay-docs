---
title: "Tauri checkout: per platform"
description: Which host opens the window on each platform, and which signals it gives.
status: partial
sources:
  - docs/flows/tauri-checkout.md
skills:
  - vpay-sdks
---

# Per platform {#per-platform}

Part of [Tauri checkout: the flow and each platform](/checkout/tauri-platforms). Notes on each host: [Android, iOS and desktop](/checkout/tauri-hosts-notes).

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

| Host                          | Window                                                                   | Dismissal signal             | `stopUrlReached`                                   |
| ----------------------------- | ------------------------------------------------------------------------ | ---------------------------- | -------------------------------------------------- |
| Android                       | Custom Tab, **requested** partial (90 % height); the browser may decline | yes: the tab closing         | wired through an App Link, never fired             |
| iOS                           | `SFSafariViewController`, `.pageSheet` with a `.large()` detent          | yes: Done **and** swipe-away | **unreachable**                                    |
| Desktop (macOS/Windows/Linux) | the payer's default browser                                              | **none**, only `dismiss()`   | not implemented                                    |
| Plain browser (no Tauri)      | `window.open` popup, address bar visible                                 | yes: the popup's `closed`    | n/a: a cross-origin popup's location is unreadable |
