---
title: The port's declarations
description: payer_fields, code, capabilities and accepted_exposure.
status: partial
sources:
  - docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md

skills:
  - vpay-provider-adapters
---

# The port's declarations

Part of [The port's operations, registration and declarations](/rails/provider-port-operations-rest).

- **`payer_fields`.** Optional. What a payer must fill in before this rail can be confirmed. One declaration drives both the rail spec the checkout page renders and the confirm-time validation of `payment_method_data[<code>][…]`, so they cannot drift. Defaults to none, right for a redirect rail. `mtn_momo` declares its MSISDN.
- **`code`.** The stable rail code, equal to its `payment_method_types` value.
- **`capabilities`.** A static declaration the core reads instead of special-casing a rail.
- **`accepted_exposure`.** Optional, `None` by default. What the key a rail's status read accepts lets someone other than vpay do, on a rail admitted under [ADR-0031](vpay:docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md). Boot logs it at `WARN`, naming the credential and never its value. Only `notchpay` declares one.
