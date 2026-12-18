---
title: MTN MoMo status, the last parts
description: account_holder_name, production and the 401 re-mint.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md

skills:
  - vpay-mtn-momo
---

# MTN MoMo status, the last parts

Part of [MTN MoMo status in this release](/rails/mtn-momo-status).

- **`account_holder_name`.** <Status s="unproven" /> WireMock only; `404` behaviour unverified. An empty or all-dots number is refused before any request.
- **MTN production.** <Status s="unproven" /> Never called; host and environment unconfirmed.
- **401, re-mint, retry.** <Status s="unproven" /> No test covers it.

Also: [Adapter flow](vpay:docs/flows/adapter-mtn-momo.md), the [live sandbox runbook](vpay:docs/runbooks/live-sandbox-test.md), [rotating a credential](vpay:docs/runbooks/rotate-rail-credentials.md), [the provider port](/rails/provider-port) and [account-holder lookup](/rails/account-holder-lookup).
