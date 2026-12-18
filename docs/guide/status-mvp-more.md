---
title: MVP conditions 5 to 8
description: Webhooks, the e2e suite, dashboard login and the hosted page.
status: partial
sources:
  - docs/status/frontend.md
  - docs/status/mobile-tauri-plugin.md
skills:
  - vpay-docs-status
---

# MVP conditions 5 to 8

Part of [What would make it an MVP](/guide/status-mvp).

- **5 Signed webhooks with the two-step outbox** (<Status s="partial" />): Real and SSRF-guarded. No merchant endpoint was ever POSTed to, and the long retry rungs never elapsed.
- **6 `just test-e2e` green against the compose stack** (<Status s="built" />): Green, four Cypress specs. The rails behind them are WireMock hosts.
- **7 `/dash/v1` login end to end: issue a token, verify it, rotate a signing key** (<Status s="partial" />): Staff sign-in, served under `human_login`, works against a real Postgres and in a real browser. Key rotation is restart-based and never observed on a deployment.
- **8 A hosted payment page, iframe and fully hosted** (<Status s="partial" />): Both are built and driven by a real browser, but not ready for production. Stub rails, and no browser has been seen enforcing `frame-ancestors`.
