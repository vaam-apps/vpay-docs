---
title: "Configuration: callbacks, signatures"
description: callback_signing_secret and the verify acknowledgement.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/rfc/0014-verifying-rail-callbacks.md
skills:
  - vpay-ops
---

# Callback signatures

Part of [Callbacks: registration and signatures](/operate/configuration-callbacks). **`credentials.callback_signing_secret`**, and `callback_signing_secret_previous` while a rotation is in flight, is the secret a rail that signs its callbacks is checked against; for Notch Pay it is the endpoint's Hash Key ([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)). It is a credential like any other: livemode demands a `${VAR}`, `Debug` redacts it, and no message prints it.

**`verify`** is `on` by default and is an acknowledgement, not a switch: a configured secret is checked whatever it says. `verify: off` is what lets a livemode deployment boot a signing rail with no secret, and the server warns at every boot that says it. The boot rules are [listed here](/operate/configuration-refusals-callbacks). The check itself is proven against stubs, and on 2026-10-24 it verified four real sandbox webhooks offline; none reached a running vpay ([Notch Pay](/rails/notchpay-signatures)).
