---
title: Capability, not provider code
description: Only mtn_momo implements the lookup; the others answer 400.
status: partial
sources:
  - docs/flows/adapter-mtn-momo.md
skills:
  - vpay-customers
---

# Capability, not provider code

Part of [Account-holder lookup](/rails/account-holder-lookup). The route branches on `supports_account_holder_lookup`, never a rail name ([the provider port](/rails/provider-port)).

- `mtn_momo`: `true`, implemented against `basicuserinfo`.
- `orange_money`: `false`, the port's default `ProviderError::Unsupported`, a `400`.
- `notchpay`: `false`, the same default.

Orange's `false` means "no Orange route is confirmed from this repository", not "Orange has none": it is an open question on the [Orange page](/rails/orange-money-unverified#what-is-unverified). An unknown rail, a disabled rail and an incapable rail all get a byte-identical `400`, so a merchant cannot enumerate which rails a deployment switched off.
