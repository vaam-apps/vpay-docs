---
title: "Token handshake: the audience"
description: Why the assertion's aud is vpay's public name, not the URL you post to.
status: partial
sources:
  - docs/flows/merchant-auth.md
skills:
  - vpay-merchant-api
---

# The audience of the assertion

Part of [The client assertion](/api/handshake-assertion).

::: warning `aud` is what vpay calls itself, not the URL you POST to
The OP compares `aud` against exactly two strings, both derived from `deployment.public_base_url`: `{public_base_url}/v1/oauth/token` and the issuer `{public_base_url}/v1/oauth`.

If your server reaches vpay by an internal name (a compose service, a private DNS name, a mesh address), the assertion's `aud` must still be the public name. Left wrong, every token request is `invalid_client` while the signature, key and lifetime are all correct, and nothing on the wire says audience.
:::
