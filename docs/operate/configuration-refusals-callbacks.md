---
title: "Configuration: refusals, callbacks"
description: Callback registration and signing rules.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/rfc/0014-verifying-rail-callbacks.md
skills:
  - vpay-ops
---

# Refusals: callbacks

Part of [Rules that refuse to boot](/operate/configuration-refusals). Each is exit `78`.

- **No `callbacks:` block on a rail told its callback URL on every submit (`mtn_momo`, `orange_money`).** The block would do nothing there, and a setting that does nothing is one somebody believes in.
- **A linked adapter that registers its callback URL must declare that it calls back.** A registered endpoint that is never called is incoherent.
- **A linked adapter that checks callbacks must declare that it calls back.** A check on a rail that never calls back would demand a secret nothing reads.
- **`livemode` and a rail that checks signatures ⇒ `callback_signing_secret`, or `callbacks.verify: off`.** Otherwise its callbacks would go unchecked in production; outside livemode it is a `WARN`.
- **No signing setting on a rail that checks none, and never `verify: off` beside a secret.** Same reason as the first.
- **No signing secret with surrounding whitespace, and no previous secret without a current one.** A trailing newline would become part of the key, and every genuine callback would be refused.
