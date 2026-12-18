---
title: "Stripe compatibility: money, status and refunds"
description: Divergences in currencies, status, idempotency, search and refunds.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# Money, status, refunds and the rest

Part of [Every divergence](/api/stripe-compat-diverge).

<!-- prettier-ignore -->
| Area | vpay's behaviour |
| --- | --- |
| Currencies | XAF and EUR in integer minor units; a confirm whose currency is not the rail's settlement currency is a `400` |
| Status vocabulary | no `failed`; a refused charge returns the intent to `requires_payment_method` with `last_payment_error` |
| In-flight idempotency key | `400`, where Stripe answers `409` |
| `search`, `/v1/balance` | not routed; `404 unknown_route` |
| `refunds.update` | metadata only, as Stripe, but an unaccepted parameter is a `400` naming it, not `parameter_unknown` |

## `refunds.create`

On an MTN or Orange charge it needs `destination[<rail>][msisdn]` or, since v0.13.0, `destination[<the charge's method type>][msisdn]`, which Stripe has no parameter for.

On a Notch Pay charge a `destination` is refused. A `201` is a `pending` refund no rail has ever settled.
