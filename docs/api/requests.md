---
title: Payment methods, idempotency and refunds
description: How the merchant API routes payment-method types, why every `POST` needs an `Idempotency-Key`, and what a refund's `201` means.
status: partial
sources:
  - docs/api/README.md
  - README.md
  - docs/flows/merchant-auth/resource-contract.md
  - docs/status/backend.md
  - docs/rfc/0003-refunds-destinations-and-the-first-ledger-postings.md
  - docs/adr/0024-customer-filters-and-manual-payments.md
  - docs/adr/0025-session-customer-onto-intent.md
  - docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/sdks/parity.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
  - examples/merchant-curl/README.md
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Payment methods, idempotency and refunds

Part of [Merchant API](/api/).

## Payment-method types and routing

Since v0.12.0, `payment_method_types[]` takes two kinds of value, and one
intent may mix them
([ADR-0029](vpay:docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md)
D6):

- **A rail code** — `mtn_momo`, `orange_money` or `notchpay` — means that rail,
  pinned, exactly as before.
- **A payment-method type** — `mtn_wallet` or `orange_wallet` — means the
  payer's wallet network and leaves the rail to vpay. A create accepts one only
  when an enabled rail serves it in the intent's currency, else a `400` naming
  `payment_method_types`. `card` and `bank_transfer` are reserved and refused.

A confirm whose `payment_method_data[type]` is a type is **routed**: vpay ranks
every enabled rail that serves the type and settles the currency, and charges
the first. The payer's fields sit under the type, as in
`payment_method_data[mtn_wallet][msisdn]`.
`payment_method_options[<type>][rail]` pins one rail; a pin that cannot take
the payment is a `400` naming that parameter, never a fallback to another rail.
A decline is not retried on the next rail: one charge per intent still holds.

What a merchant should know before relying on it:

- **The ranking is provisional.** Its one component is a weight per rail that
  the operator configures (`routing.weights`, equal by default), and ties go to
  the lower rail code. With equal weights that sends `mtn_wallet` to
  `mtn_momo` and `orange_wallet` to `notchpay`: a tie-break, not a preference.
  The maintainer decided on 2026-10-23 that the fee is the
  next component, which is not built, and that no measured quantity, such as a
  completion rate, moves traffic on its own
  ([RFC-0008](vpay:docs/rfc/0008-payment-method-routing.md)).
- **`orange_wallet` needs different fields depending on the rail.**
  `orange_money` is a redirect rail and needs `return_url`; `notchpay` is a
  push rail and needs `msisdn`. A server-side confirm has to pin to know which
  to send. A confirm that sends `msisdn` works only while `notchpay` ranks
  first.
- **vpay does not check a payer's number against the network they chose.**
  On Notch Pay a number from the other network is refused by the rail, and
  the charge fails as `invalid_payer`, an answer seen in Notch Pay's sandbox
  and proven in vpay against a stub of it.
- **The outcome is on the intent; the decision is not.** Since v0.14.0 every
  `payment_intent` carries `payment_method_details`: `null` until it has a
  charge, then `{ "type": …, "rail": … }`. `rail` is the rail the charge was
  made on. `type` is the method type the charge records, or `null` where it
  records none (a rail-code `notchpay` confirm, or a charge from before
  migration `0053`); it is never inferred from the rail. It is on the `/v1`
  routes, the payer's `/v1/browser` routes and every `payment_intent.*` event
  written since; an older event keeps the thirteen keys it was written with.
  The ranking that chose the rail stays in vpay's database, on no `/v1` object
  ([verification](vpay:docs/status/verification/2026-10-24-rail-on-v1.md)).
- **A routed charge is refunded under its method type or its rail's code.**
  Since v0.13.0 `POST /v1/refunds` accepts
  `destination[<the charge's method type>][…]`, such as
  `destination[mtn_wallet][msisdn]`, beside `destination[<rail code>][…]`, so
  refunding a routed charge no longer means knowing which rail won. The type is
  the one the charge records: set on every routed charge, and on a rail-code
  charge whose rail serves one type. Another type, a type on a charge that
  records none, or both keys at once is a `400` naming `destination`. Since
  v0.14.0 the rail itself is on the intent too, as
  `payment_method_details.rail`, the other half of the maintainer's decision
  ([verification](vpay:docs/status/verification/2026-10-24-refund-by-method-type.md)).
- **Neither SDK can send a confirm by type or a pin** yet
  ([SDK parity](vpay:docs/sdks/parity.md)). The checkout session's browser
  answer offers a type as one entry, flowing as its first-ranked rail; the
  checkout page's rendering of it has no frontend test.

Routing is proven against WireMock and a real Postgres; no confirm by type has
reached a real rail.

## `Idempotency-Key` is required on every `POST`

This is stricter than Stripe, where the header is optional. A `POST` without one
is a `400` naming `idempotency_key`, before anything is created. Keys are 1–255
printable-ASCII bytes, scoped to your merchant, and kept for 24 hours; the
worker's hourly `sweep_expired` job deletes expired ones. Both vpay
SDKs, and stripe-node, send one on every `POST` automatically, so in practice
this only bites a hand-rolled client.

| What you did                             | What you get                                            |
| ---------------------------------------- | ------------------------------------------------------- |
| Same key, same body, first call finished | the stored response, byte for byte                      |
| Same key, different body                 | `400` `idempotency_error` / `idempotency_key_in_use`    |
| Same key, first call still running       | `400` `idempotency_error` / `idempotency_key_in_flight` |
| First call answered `5xx`                | the key is released; the retry re-executes              |
| Deployment changed under a replay        | the replay still answers what the original did          |

Stripe answers `409` for a key still in flight; vpay answers `400`, because the
status comes from the error's category. Branch on `code`, which is distinct
either way.

The case that matters most is a confirm that timed out at the rail. The `502`
releases the key, and the retry re-executes — which is safe, because it is not
the key that prevents a second charge but the database rule "one charge per
intent, forever":

```mermaid
sequenceDiagram
  autonumber
  participant M as Merchant backend
  participant V as vpay /v1
  participant DB as Postgres
  participant R as Rail
  M->>V: POST /v1/payment_intents/pi_x/confirm (Idempotency-Key K)
  V->>DB: claim K, commit a submitting charge
  V->>R: submit charge
  R--xV: no readable answer
  V->>DB: release K (a 5xx is never stored)
  V-->>M: 502 provider_unavailable
  M->>V: same call, same key K
  V->>DB: claim K again
  DB-->>V: this intent already has a live charge
  V-->>M: 409 "being resolved with the rail, poll GET"
  M->>V: GET /v1/payment_intents/pi_x
  V-->>M: the intent, as the worker resolves it
```

::: warning Do not open a second intent after a 502
On a push rail a second PaymentIntent prompts the payer's handset a second time
for the same money. Retry under the same key, and if the answer is the `409`
saying the charge is being resolved, poll the `GET`. Only a `409` saying the
charge is terminal means "create a new intent".
:::

Since v0.11.0 a `502` can also carry the code
`charge_needs_reconciliation`: the rail answered, and only a person can settle
what it said. Handle it as the `502` above. The charge stays live, the worker
escalates it to `unresolved` for an operator, and the intent stays where it is
until a terminal answer arrives ([reconciler](/payments/reconciler)). Only the
Notch Pay and Orange adapters raise it, and no test drives it through a
confirm end to end.

A rail that answers and declines is a different case from one that does not
answer. `confirm` then returns `409` `charge_declined`: the charge is `failed`,
the intent stays in `requires_payment_method` carrying the reason, and one
`payment_intent.payment_failed` event is emitted. At <Release /> a confirm
settles the decline first and records the attempt second, so once the decline is
settled, a failure to record the attempt is logged and you still get the `409`.
When the worker resubmits a charge the rail has no record of and the rail
declines it, the worker fails the charge the same way. A retry after a decline
is a new PaymentIntent.

## Refunds: a `201` is not money back

A `201` from `POST /v1/refunds` means vpay wrote the refund as `pending`,
reserved its amount against the intent, emitted `charge.refunded` in the same
transaction, and instructed the rail. It does **not** mean money moved:

- **nothing settles a `pending` refund** — the provider port has no refund
  status read and there is no refund poll ladder (RFC-0003 open question 8);
- `mtn_momo::refund` makes MTN's Disbursements `transfer` call, but no real
  Disbursements credential exists in the project and that product has never been
  called — it is WireMock-proven only;
- `orange_money::refund` is a declared `NotImplemented` token, which fails the
  refund, releases its reservation and answers `501` `not_implemented` — the
  only route on `/v1` where a caller can receive that code;
- `notchpay::refund` is a declared `NotImplemented` token too, so a refund on a
  Notch Pay charge also answers `501`.

`destination[<rail code>][msisdn]` is required on MTN and Orange (a refund
there is an outbound transfer and needs a payee). The key is the charge's
**rail** code, such as `destination[mtn_momo][msisdn]`, or, since v0.13.0, the
payment-method type the charge records, such as `destination[mtn_wallet][msisdn]`;
never another type, and never both. Notch Pay refunds to
the instrument that paid, so a `destination` sent for it is a `400` naming
`destination`, before the token is reached. And
`POST /v1/refunds/{id}/cancel` in practice refuses every refund the create route
produces, because the rail has already been handed the transfer by the time you
hold the `re_…`.
