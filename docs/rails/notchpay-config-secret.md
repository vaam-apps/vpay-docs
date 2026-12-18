---
title: Notch Pay signing-secret boot rules
description: When a callback_signing_secret or verify off is required, and what is refused.
status: built
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md
skills:
  - vpay-notchpay
---

# Notch Pay signing-secret boot rules

Part of [Notch Pay configuration](/rails/notchpay-callbacks-config). These are the rules for the [webhook signature](/rails/notchpay-signatures#webhook-signatures) secret:

- **In livemode, a `callback_signing_secret` or `callbacks.verify: off`.** Outside livemode a rail with no secret boots with a `WARN`. `verify: off` without a secret boots with one in either mode, at every boot.
- **Never both.** A configured secret is checked whatever `verify` says, so `off` beside one is refused.
- **No surrounding whitespace**, such as a trailing newline from the file the Secret came from, and **no previous secret without a current one**. Every boot logs a `WARN` while `callback_signing_secret_previous` is set.

Each refusal exits `78` and names the rule, never the secret.
