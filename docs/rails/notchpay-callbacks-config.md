---
title: Notch Pay configuration
description: The providers block, and the boot rules on keys, channel and currency.
status: built
sources:
  - config/application-notchpay-sandbox.yml
skills:
  - vpay-notchpay
---

# Notch Pay configuration

Part of [Notch Pay](/rails/notchpay).

```yaml
providers:
  - code: notchpay
    host:
      url: https://api.notchpay.co # one host for sandbox and production
      label: notchpay
    currency: XAF # the only one allowed
    settings:
      channel: cm.mobile # the only value this setting takes; a charge routed by method type is sent cm.mtn or cm.orange
      description: Payment # optional; the one free-text field Notch Pay receives
      accept_public_key_exposure: true # livemode refuses to boot without it
    credentials:
      public_key: ${NOTCHPAY_PUBLIC_KEY}
      private_key: ${NOTCHPAY_PRIVATE_KEY}
      callback_signing_secret: ${NOTCHPAY_HASH_KEY} # the endpoint's Hash Key
      # callback_signing_secret_previous: ${NOTCHPAY_HASH_KEY_PREVIOUS} # during a rotation only
    callbacks: # optional; absent (or `{}`) means `register: off` and `verify: on` on this rail
      register: off # or `check` (list, never create) or `ensure` (create vpay's endpoint)
      # verify: off # livemode without a Hash Key only: accept unverified webhooks
```

Boot refuses a block lacking either key, naming a channel other than `cm.mobile`, or a currency other than `XAF`. `cm.mtn` and `cm.orange` are chosen per charge from the payer's network, never configured: set for a whole deployment, either would fail every payer on the other network. Notch Pay serves sandbox and production from one host, so **the livemode rule is on the keys**: in livemode a key containing `test.` or `test_` refuses to boot, and outside livemode a key with neither does. The real test-mode keys carry `test.`, which vpay measured and corrected for in v0.9.0. The error names the key and never prints it.

More: [signing-secret rules](/rails/notchpay-config-secret), [accounts](/rails/notchpay-config-accounts).
