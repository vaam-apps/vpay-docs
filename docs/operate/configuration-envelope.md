---
title: "Configuration: the envelope key flags"
description: The two Ed25519 response keys, as files.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0003-yaml-configuration.md
skills:
  - vpay-ops
---

# The envelope key flags

Part of [Two layers: flags, then the file](/operate/configuration-layers). The two envelope flags, new in <Release />, name the seeds of vpay's two Ed25519 **response keys**: the signed `/v1`, `/dash/v1` and `/svc/v1` seal every answer with one of them, and every client pins both public halves, so a rotation is a swap rather than a flag day ([Signed requests](/api/signed-keys)).

They are files, not values, for the same Secret-mount reason as the RS256 key, and `serve` refuses to start (exit `78`) when one is missing or malformed, or when the two are the same seed. Both public keys are logged at `info` at boot. `cargo xtask gen-envelope-key --out <dir> --name <stem>` writes a `.seed` and a `.pub`. A merchant's own signing key is a different pair, registered as `merchant_clients[].cose_keys`.
