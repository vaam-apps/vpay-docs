---
title: "Signed requests: refusals in the SDKs"
description: How the SDKs report a refusal, and what the layer does not cover.
status: built
sources:
  - docs/flows/signed-transport.md
skills:
  - vpay-merchant-api
---

# Refusals in the SDKs

Part of [What a refusal looks like](/api/signed-refusals).

An unsigned answer becomes `VpayUnsignedResponseError` (Rust: `Error::Unsigned`). An answer that does not verify under the pinned keys becomes `VpayUnverifiedResponseError` (Rust: `Error::Unverified`).

Neither SDK follows a redirect, and both bound the body they read to 8 MiB.

## Outside the layer

`/healthz` and `/readyz` on the traffic port, `/livez` and `/metrics` on the observability port, the payer's `/v1/browser/*`, the staff surface `/dash/v1/*` (which has its own layer), rail callbacks under `/provider/*`, and the merchant OAuth provider under `/v1/oauth/*`.
