---
title: "Signed requests: rotation"
description: How to rotate vpay's response key and a merchant's signing key without a flag day.
status: built
sources:
  - docs/flows/signed-transport.md
skills:
  - vpay-merchant-api
---

# Rotation

Part of [Signed requests](/api/signed-requests). The keys are on [the keys](/api/signed-keys).

## vpay's response key

1. Publish `next`'s public half first, so merchants pin both.
2. Once they have it, swap the two seeds and generate a new `next`.

An answer sealed by either pinned key verifies, so the swap is not a flag day. A client that never learned `next` refuses the first answer after the swap, which is the failure this order avoids.

## A merchant's key

1. Register the new public key beside the old one.
2. Move the merchant's backends over.
3. Remove the old one in a config change.

A removed key stops authenticating on the next deploy.

An urgent revocation is a `disabled_clients` row for the whole client. It takes effect on the next request, with no restart.

## What boot checks

`vpay-server` logs both public response keys at boot, which are what an operator hands a merchant to pin.

It refuses to start, with exit `78`, if either file is missing or malformed, if the two are the same seed, or if the merchant key registry cannot be built. Boot also refuses a malformed `cose_keys` entry and a key registered twice anywhere in the file.
