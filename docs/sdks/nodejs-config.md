---
title: "Node.js SDK: configuration"
description: The VpayClient options, and the audience setting that bites.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# Configuration worth knowing

Part of [Node.js SDK](/sdks/nodejs).

<!-- prettier-ignore -->
| Option | Default | Note |
| --- | --- | --- |
| `baseUrl` | none | Required. Where this process sends the request |
| `clientId` | none | Required, kept for logs; not sent |
| `privateKey` | none | An Ed25519 seed (bytes or unpadded base64url), PKCS#8 PEM or a `KeyObject`. An RSA or P-256 key is a `VpayConfigError` |
| `signer` | none | Instead of `privateKey`: `{ publicKey, sign(tbs) }` for a key in a KMS or HSM. A signature that does not verify is refused before it is sent |
| `serverKeys` | none | Required. `{ current, next? }`. Pin `next` before vpay rotates, so a rotation is not a flag day |
| `audience` | `baseUrl` | What every signature is addressed to: vpay's `deployment.public_base_url` |
| `timeoutMs` | `30000` | Every resource call |
| `agent` | global | An `http.Agent`/`https.Agent` for a proxy or a pool; there is no `fetch` option |

**The one that bites:** if your server reaches vpay by an internal name (a compose service, a private DNS name) while vpay's public base URL is something else, set `audience` to the public URL. Otherwise every call is vpay's coarse unsigned `401`, with nothing in it pointing at the cause.
