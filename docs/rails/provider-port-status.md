---
title: Provider port status in this release
description: What is built and what has met only WireMock.
status: partial
sources:
  - docs/flows/provider-port.md
  - docs/reference/rails.md
skills:
  - vpay-provider-adapters
---

# Provider port status in this release

Part of [The provider port](/rails/provider-port). Record: [provider-port flow § Status](vpay:docs/flows/provider-port.md#status).

- **Trait, capabilities, `Measured`.** <Status s="built" /> `vpay-provider`; unit-tested.
- **Shared conformance suite over all three rails.** <Status s="built" /> Real `wiremock/wiremock` containers.
- **Callback route as a hint.** <Status s="partial" /> Built and tested; never called by a real rail; no rate limit. MTN's HTTP method and whether Orange's body carries `order_id` are open.
- **`verify_callback`, `callback_check`.** <Status s="partial" /> Notch Pay's check, boot refusals and verdict counter against WireMock and a real Postgres. On 2026-10-24 it answered `Verified`, offline, for four real sandbox webhooks. None reached a running vpay.
- **Orange `notif_token` comparison.** <Status s="not-built" /> The route discards the received token.
- **MTN over the port.** <Status s="partial" /> Over seven sandbox payments succeeded on 2026-09-15.
- **Orange over the port.** <Status s="unproven" /> WireMock only; never called.
- **Notch Pay over the port.** <Status s="partial" /> Six sandbox payments on 2026-10-21 and 22, on the one-call build; WireMock otherwise. See [Notch Pay](/rails/notchpay).

More: [what is still unproven](/rails/provider-port-status-unproven).
