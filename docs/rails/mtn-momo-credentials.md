---
title: MTN credentials and tokens
description: Three credential layers, and Collections and Disbursements as separate products.
status: partial
sources:
  - docs/runbooks/rotate-rail-credentials.md
skills:
  - vpay-mtn-momo
---

# MTN credentials and tokens

Part of [MTN MoMo](/rails/mtn-momo). The commonest onboarding bug is confusing MTN's three layers: a **subscription key** (`Ocp-Apim-Subscription-Key`, one per product), an **API user and API key** (created once via `POST /v1_0/apiuser`), and the **access token** (`POST /{product}/token/`, HTTP Basic, JSON grant, `expires_in 3600`, one per product). A token serves Collections (`requesttopay`, status, `basicuserinfo`) or Disbursements (`transfer`, never called).

Collections and Disbursements are **separate products** with separate subscription keys and separately scoped tokens. vpay configures them separately and **no Disbursements key falls back to its Collections twin**:

- **Collections:** `credentials.subscription_key`, `settings.api_user`, `credentials.api_key`.
- **Disbursements:** `credentials.disbursement_subscription_key`, `settings.disbursement_api_user`, `credentials.disbursement_api_key`.

The Collections keys are required at boot (a missing one is exit 78). The Disbursements keys are not, and an empty one makes `refund` answer `ProviderError::Config` naming it. Rotating them: the [rail-credential runbook](vpay:docs/runbooks/rotate-rail-credentials.md).

More: [the token grant and cache](/rails/mtn-momo-token).
