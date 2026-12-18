---
title: "Configuration: status, the rest"
description: Routing weights, signing keys, auth methods and what is not built.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# Status, the rest

Part of [Status in this release](/operate/configuration-status).

- **`routing.weights` and its six refusals** <Status s="partial" />: each refusal tested and mutation-checked; the weight is the score's only component; the fee is not built.
- **`merchant_clients[].cose_keys` and its two boot refusals** <Status s="built" />: each refusal unit-tested in `vpay-config`; the signed `/v1` reads them on every request. The base file leaves the list empty, so its placeholder merchant can sign nothing.
- **`auth.methods` and its refusals, the misplaced-key fix** <Status s="built" />: one fixture per rule in `vpay-config` (20 refusal and 5 loading fixtures at VPA-1, more since).
- **The two envelope key flags** <Status s="built" />: `a_missing_envelope_key_flag_is_exit_78_naming_the_flag` and `identical_or_malformed_envelope_keys_are_exit_78_without_echoing_them`.
- **`dashboard:` and `service_clients:`** <Status s="partial" />: validated and read by the console's integration suites; no service has paired a key, and vaam's side is not built.
- **Hot reload** <Status s="not-built" />: by design: a config change is a redeploy.
- **Checkout-page files in Kubernetes** <Status s="not-built" />: the chart templates no ConfigMap for them.

The full record is [the flow's Status section](vpay:docs/flows/configuration.md#status).
