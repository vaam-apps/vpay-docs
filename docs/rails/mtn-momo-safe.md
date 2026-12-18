---
title: Why MTN is a safe push rail
description: MTN lets the caller supply its reference and query status by it.
status: built
sources:
  - docs/flows/adapter-mtn-momo.md

skills:
  - vpay-mtn-momo
---

# Why MTN is a safe push rail

Part of [MTN MoMo](/rails/mtn-momo).

## Why MTN is a safe push rail

A push rail is safe only if two things hold, because the payer's phone buzzes _before_ vpay learns whether its request succeeded ([adding a rail](/rails/provider-port-adding)). MTN satisfies both:

- **The caller supplies its own reference.** Yes: `X-Reference-Id`, which _is_ the transaction id.
- **Final status is queryable by that reference.** Yes: `GET /collection/v1_0/requesttopay/{ref}`.

So a crash after submit is recoverable: vpay minted and stored the reference and can always ask. A duplicate submit is answered `409 RESOURCE_ALREADY_EXIST`, which the adapter reports as `Submitted`, not an error.
