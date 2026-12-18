---
title: "Webhooks: endpoints and secrets"
description: Webhook endpoints are YAML configuration, with one or two secrets for rotation.
status: built
sources:
  - docs/flows/webhooks/endpoints-and-egress.md
  - docs/runbooks/rotate-signing-key.md
skills:
  - vpay-webhooks
---

# Endpoints and secrets are configuration

Part of [Webhooks](/api/webhooks).

There is no `/v1/webhook_endpoints` and no endpoints table. An endpoint is an entry under `merchant_clients[].webhooks[]` in YAML, with an operator-chosen `id`, a `url` and one or two `secrets`:

```yaml
merchant_clients:
  - client_id: demo-merchant
    webhooks:
      - id: primary
        url: https://merchant.example/hooks/vpay
        secrets:
          ["${MERCHANT_WEBHOOK_SECRET}", "${MERCHANT_WEBHOOK_SECRET_NEXT}"]
```

A second secret is how a rotation has no window: both sign, the receiver accepts either, then the old one is removed.

In livemode a secret must come from the environment and be at least 32 bytes once resolved. Changing any of this is a deploy of both `vpay-server` and `vpay-worker`.

Other keys: [what these secrets are not](/api/webhooks-keys).
