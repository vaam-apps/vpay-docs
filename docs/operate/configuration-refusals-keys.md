---
title: "Configuration: refusals, routing and keys"
description: Routing weights, COSE keys and merchant registrations.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/rfc/0008-payment-method-routing.md
skills:
  - vpay-ops
---

# Refusals: routing and keys

Part of [Rules that refuse to boot](/operate/configuration-refusals). Each is exit `78`.

- **`routing.weights`: a configured rail, a known method type, a weight up to 1000, no duplicates.** Each a named error in `validate_all`.
- **`routing.weights`: a type the rail's adapter serves; every enabled rail serves at least one type.** Checked at boot against the linked adapter.
- **`merchant_clients[].cose_keys`: each an Ed25519 public key in unpadded base64url, any label 1 to 64 characters, no key registered twice in the file.** Since v0.15.0. They are what authenticates a signed `/v1` call since <Release />.
- **Every merchant registration has `cose_keys` or a `jwks`; `jwks`, `grant_types` and `allowed_audiences` only together.** A registration nobody can authenticate as, or a dormant OAuth half, is refused.
