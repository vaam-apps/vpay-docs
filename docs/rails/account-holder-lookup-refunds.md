---
title: Refunds ask the same question
description: POST /v1/refunds looks up a nominated payee through the same function.
status: unproven
sources:
  - docs/flows/account-holder-lookup.md
skills:
  - vpay-customers
---

# Refunds ask the same question

Part of [Account-holder lookup](/rails/account-holder-lookup). Since 2026-09-16 `POST /v1/refunds` also looks up a nominated payee before it instructs a transfer, through the same function, so it is counted and logged like the route. It is narrower: it refuses a number the rail has no record of with a `400` naming `destination`, and never compares a name, because vpay holds no verified buyer name. It skips the lookup on a rail whose capability is `false`.

So the reserved decisions are about **lookups**, not one path: a credential with `payments:write` can put any number in `destination` on a refund of its own intent and read "not a registered account" off the `400` without calling `GET /v1/account_holders`. See [refund destinations on MTN](/rails/mtn-momo-operations#refunds-via-disbursements) and [Customers](/api/customers).
