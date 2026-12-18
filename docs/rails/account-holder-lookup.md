---
title: Account-holder lookup
description: GET /v1/account_holders answers whose mobile-money account a number is.
status: unproven
sources:
  - docs/flows/account-holder-lookup.md
skills:
  - vpay-customers
---

# Account-holder lookup

`GET /v1/account_holders` answers one question: _whose mobile-money account is this number?_ It exists for integrators whose refund flow lets a buyer nominate a **different** number to receive their money: before paying out, they match the nominated account's registered name against the buyer's verified one. Without a lookup every nomination is refused: safe, and useless.

It is **the only `/v1` route that returns information about a person who is not the caller**, and every design decision follows. Agents load [vpay-customers](skill:vpay-customers).

::: warning Not safe to expose to untrusted merchants without ingress rate limiting
As shipped, any credential that can call `/v1` can turn a list of phone numbers into names at whatever rate it can make requests, and vpay keeps no record. vpay's documentation names this as the condition on turning the route on.
:::

- [What happens](/rails/account-holder-lookup-flow), [the wire](/rails/account-holder-lookup-wire), [answers](/rails/account-holder-lookup-answers)
- [Privacy](/rails/account-holder-lookup-privacy), [refunds](/rails/account-holder-lookup-refunds), [capability](/rails/account-holder-lookup-capability)
- [Metrics](/rails/account-holder-lookup-metrics), [problems](/rails/account-holder-lookup-problems), [status](/rails/account-holder-lookup-status)
