---
title: Three answers, never two
description: A holder, no record, and an error are different facts.
status: unproven
sources:
  - docs/flows/account-holder-lookup.md
skills:
  - vpay-customers
---

# Three answers, never two

Part of [Account-holder lookup](/rails/account-holder-lookup).

- `Ok(Some(holder))`: `200`, `name: "…"`, `verified: true`. The rail named a holder.
- `Ok(None)`: `200`, `name: null`, `verified: false`. The rail answered and **has no record of this number**.
- `Err(..)`: `502` rail unreachable, `500` misconfiguration, `400` rail has no such API. **Nobody asked, or the rail could not answer.**

The middle is a fact about the **number**, the last about the **lookup**. A caller should refuse a nomination on both, but only one is the buyer's to fix and only one is worth paging an operator about. Reporting an unreachable rail as `Ok(None)` would tell an integrator a real person's account does not exist, so the adapter maps exactly one status, `404`, to `Ok(None)`, and the route matches on the result instead of propagating it.

What MTN answers: `200` with a name is found. `200` with no name field is `Malformed`, an error. `404` is not found. `401` or `403` is `provider_account_blocked` and pages. `500` with a configuration code is `Config`, a `500`. Other `5xx`, a timeout or unreachable is `Transport`, a `502`.
