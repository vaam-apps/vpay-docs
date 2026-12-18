---
title: "Configuration: callbacks, registration"
description: The optional callbacks block and its register setting.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
skills:
  - vpay-ops
---

# Callbacks: registration and signatures {#callbacks-registration-and-signatures}

Part of [Configuration: credentials and boot rules](/operate/configuration-credentials). A rail can carry an optional `callbacks:` block, and a rail whose adapter checks signatures takes a signing secret among its credentials:

```yaml
providers:
  - code: notchpay
    # …
    credentials:
      # …
      callback_signing_secret: ${NOTCHPAY_HASH_KEY} # the endpoint's Hash Key
      # callback_signing_secret_previous: ${NOTCHPAY_HASH_KEY_PREVIOUS} # during a rotation only
    callbacks: # optional
      register: off # or `check` (list, never create) or `ensure` (create vpay's endpoint)
      # verify: off # livemode without a signing secret only
```

**`register`** is read by the worker's `ensure_callbacks` job, at every worker start and hourly, and by `vpay-server callbacks ensure`, and only for an **enabled** rail whose adapter keeps its callback URL registered with the account, today `notchpay` alone. Unset (no block, or `callbacks: {}`), it is the rail's own default, which its adapter declares: `ensure`, except `notchpay`, which is `off` since v0.12.0, so vpay asks a Notch Pay account nothing unless told to ([Notch Pay](/rails/notchpay-callbacks#callbacks)). With `ensure` vpay lists the account's webhook endpoints and creates its own when it is missing; it never modifies or deletes one. A misspelt key inside the block is refused, not ignored. The pass has been proven against a WireMock Notch Pay only, never against a real account ([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)).
