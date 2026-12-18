---
title: "Stripe compatibility: which error class you catch"
description: How vpay's answers map to stripe-node's error classes, and the retry advisory.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# Which error class you catch

Part of [Stripe SDK compatibility](/api/stripe-compat).

stripe-node picks the class from the **status first**, and vpay derives status, `type` and `code` from one classification. So this mapping is a property of the two designs meeting.

<!-- prettier-ignore -->
| vpay answer | What you catch |
| --- | --- |
| `404` `resource_missing` | `StripeInvalidRequestError`, `err.code === "resource_missing"` |
| `400` `invalid_request` | `StripeInvalidRequestError`, `err.param` naming the field |
| `400` `idempotency_error` | `StripeIdempotencyError` |
| the coarse unsigned `401` | `StripeAuthenticationError`, `code: "unsigned_response"`, once; vpay does not say why it refused |
| `403` (missing scope) | `StripePermissionError`, because stripe-node branches on the status |
| `409` (lifecycle conflict) | `StripeAPIError` |
| `502` (rail transport) | `StripeAPIError`, and stripe-node retries it |
| `429` | never emitted |

The retry advisory is on [retries](/api/stripe-compat-retries).
