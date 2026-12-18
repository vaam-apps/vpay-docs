---
title: "Signed requests: the keys"
description: The three keys of the signed transport, where each is configured, and who holds it.
status: built
sources:
  - docs/flows/signed-transport.md
skills:
  - vpay-merchant-api
---

# The keys

Part of [Signed requests](/api/signed-requests).

<!-- prettier-ignore -->
| Key | Configured in | Private half | Public half pinned by |
| --- | --- | --- | --- |
| A merchant's signing key | `merchant_clients[].cose_keys` in the YAML: one or more, optionally labelled | the merchant only | vpay |
| vpay's response key, `current` | `--envelope-signing-key-file` / `VPAY_ENVELOPE_SIGNING_KEY_FILE`, a file with a seed | vpay | every client |
| vpay's response key, `next` | `--envelope-signing-key-next-file` / `VPAY_ENVELOPE_SIGNING_KEY_NEXT_FILE` | vpay | every client |

A public key is 43 characters of unpadded base64url; a seed file is 32 bytes in the same encoding.

`cargo xtask gen-envelope-key --out <dir> --name <stem>` writes `<stem>.seed` and `<stem>.pub`, and `just gen-envelope-keys` makes throwaway ones for the compose stacks. The Helm chart takes the server seeds from a Secret (`envelopeKeys.existingSecret`) and generates none.
