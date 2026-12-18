---
title: Notch Pay callback status
description: Registration, parsing, boot rules and the signature check.
status: partial
sources:
  - docs/status/verification/2026-10-23-webhook-signatures.md
skills:
  - vpay-notchpay
---

# Notch Pay callback status

Part of [status](/rails/notchpay-status).

- **Callback registration (RFC-0013).** <Status s="unproven" /> `off` on this rail unless `register` says otherwise. Proven against WireMock and a real Postgres, including that an unset `register` asks the account nothing. Never run against a real account. The probe's API-created endpoint received nothing; one registered in the dashboard delivers (2026-10-24).
- **Callback parsing.** <Status s="partial" /> Since v0.13.0 it reads the event under `event`, as the four 2026-10-24 webhooks name it; tests built from those bodies are mutation-checked. Before v0.13.0 it refused them. None reached a running vpay's route.

More: [boot rules and the check](/rails/notchpay-status-callbacks-more).
Also: [the adapter flow](vpay:docs/flows/adapter-notchpay.md), [the dated verification pages](vpay:docs/status/verification/2026-10-21-notchpay-step5.md), [the sandbox runbook](vpay:docs/runbooks/notchpay-sandbox-test.md), [RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md), [`vpay-notchpay`](vpay:docs/reference/vpay-notchpay.md), [Providers](vpay:docs/status/providers.md), [the provider port](/rails/provider-port) and [MTN MoMo](/rails/mtn-momo).
