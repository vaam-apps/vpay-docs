---
title: The port's operations, registration and declarations
description: ensure_callback_endpoint, default_callback_registration, payer_fields, code, capabilities and accepted_exposure.
status: partial
sources:
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
skills:
  - vpay-provider-adapters
---

# The port's operations, registration and declarations

Part of [the port's operations](/rails/provider-port-operations).

- **`ensure_callback_endpoint`.** Optional, since v0.11.0. Called only on a rail declaring `callback_url_mode: Registered` whose registration is on, by the worker's `ensure_callbacks` pass and by `vpay-server callbacks ensure`, under a database lock. Lists the account's webhook endpoints and creates vpay's at most once when asked to write. **It never modifies or deletes an endpoint.** Defaults to `ProviderError::Unsupported`. Only `notchpay` overrides it ([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)).
- **`default_callback_registration`.** Optional, since v0.12.0. What the pass does when the deployment leaves `providers[].callbacks.register` unset: `Ensure` (the default) or `Off`. An explicit setting wins. `notchpay` answers `Off`: vpay asks a Notch Pay account nothing unless the deployment says `register: ensure` or `check`.

More: [declarations](/rails/provider-port-declarations).
