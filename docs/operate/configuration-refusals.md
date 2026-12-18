---
title: "Configuration: rules that refuse to boot"
description: Tenancy, currency and livemode rules, each exit 78.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# Rules that refuse to boot {#rules-that-refuse-to-boot}

Part of [Configuration: credentials and boot rules](/operate/configuration-credentials). A selection of what boot refuses, most of it in `Config::validate_all` and the rest at boot against the linked adapters. Each is exit `78`. More: [checkout and workers](/operate/configuration-refusals-checkout).

- **Every merchant registration has a unique `merchant_id`.** It is the `/v1` tenancy boundary, and no foreign key backs it.
- **Currency exponents match the canonical table.** A 100x amount bug is otherwise silent ([Money](/payments/money)).
- **`livemode` ⇒ every host is `https://`.**
- **`livemode` ⇒ no host labelled `wiremock`, `stub`, `mock` or `localhost`.** What makes "the code cannot tell a stub from a real rail" safe.
- **`livemode` ⇒ secrets are written as `${VAR}`, never literals.** Checked against the file's _text_, before resolution.

`livemode` is a single boolean under `deployment:`. Every file in the repository sets it `false`, so none of them exercises the livemode rules outside tests.
