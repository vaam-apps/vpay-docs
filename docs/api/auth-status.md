---
title: "Authentication: status in this release"
description: What of merchant authentication is built, partial or not built.
status: partial
sources:
  - docs/flows/merchant-auth.md
  - docs/adr/0028-a-spent-jti-outlives-the-validators-leeway.md
skills:
  - vpay-merchant-api
---

# Status in this release

Part of [Authentication](/api/authentication).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Signed requests (`keypair`) | <Status s="built" /> | see [Signed requests](/api/signed-status) |
| `auth.methods`, its boot refusals, `/.well-known/vpay-auth` | <Status s="built" /> | a `ConfigError` fixture per rule; 17 router cases |
| Token endpoint, discovery, JWKS | <Status s="built" /> | `merchant_token_flow.rs`, real router and Postgres, in CI |
| A token accepted on `/v1` beside the signature | <Status s="partial" /> | router cases; the round trip is CI's |
| Replay protection (`jti` spent once) | <Status s="built" /> | `the_same_client_assertion_cannot_be_spent_twice` |
| Kill switch (`disabled_clients`) | <Status s="built" /> | `a_disabled_client_is_refused_with_invalid_client_and_401` |
| A token mode in either SDK | <Status s="not-built" /> | VPA-6 would restore it |
| Per-merchant `jti` namespace, rate limiting | <Status s="not-built" /> | 2026-09-02 security review |
| A real merchant completing either way in | <Status s="not-built" /> | no run outside a test process |

The full record is [merchant-auth.md § Status](vpay:docs/flows/merchant-auth.md#status).
