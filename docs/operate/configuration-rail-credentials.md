---
title: "Configuration: rail credentials"
description: A ${VAR} placeholder per credential, and what Debug prints.
status: partial
sources:
  - docs/flows/configuration.md
  - config/application.yml
skills:
  - vpay-ops
---

# Rail credentials {#rail-credentials}

Part of [Configuration: credentials and boot rules](/operate/configuration-credentials). Credentials are written as `${VAR}` placeholders and resolved from the process environment. This is the `mtn_momo` block from `config/application.yml`, with its comments removed:

```yaml
providers:
  - code: mtn_momo
    host:
      url: http://wiremock-mtn:8080
      label: mtn-sandbox-wiremock
    display_name:
      en: MTN Mobile Money
      fr: MTN Mobile Money
    currency: EUR
    settings:
      subscription_key_header: Ocp-Apim-Subscription-Key
      target_environment: sandbox
      api_user: ${MTN_API_USER}
      disbursement_api_user: ${MTN_DISBURSEMENT_API_USER}
    credentials:
      subscription_key: ${MTN_SUBSCRIPTION_KEY}
      api_key: ${MTN_API_KEY}
      disbursement_subscription_key: ${MTN_DISBURSEMENT_SUBSCRIPTION_KEY}
      disbursement_api_key: ${MTN_DISBURSEMENT_API_KEY}
```

`settings` are printed in full by the config's `Debug` output; `credentials` are redacted, which is why anything secret belongs in `credentials`. The base file references ten variables in total: nine rail variables (`MTN_*` above plus `ORANGE_MERCHANT_KEY`, `ORANGE_CLIENT_ID`, `ORANGE_CLIENT_SECRET`) and `MERCHANT_WEBHOOK_SECRET` for webhook signing. Every environment that loads the file must define all ten, including the server, which never delivers a webhook but validates the same document.

::: warning The Disbursements keys are defined, not real
The three `MTN_DISBURSEMENT_*` variables feed MTN refunds. They are deliberately _not_ required keys, so an empty value boots and a refund then fails loudly. No deployment holds a real MTN Disbursements credential; the compose stack's values are stubs aimed at WireMock. See [MTN MoMo](/rails/mtn-momo).
:::
