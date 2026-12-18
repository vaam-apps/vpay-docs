---
title: What is unverified about Orange
description: Open items in vpay's "To confirm with Orange Cameroun" list.
status: unproven
sources:
  - docs/flows/adapter-orange-money.md
skills:
  - vpay-orange-money
---

# What is unverified about Orange {#what-is-unverified}

Part of [Orange Money](/rails/orange-money). Each item blocks something concrete, and all are on vpay's "To confirm with Orange Cameroun" list:

- The error-body vocabulary for `webpayment`: a 4xx other than 401 or 404 becomes `provider_error` carrying the raw body.
- Whether `FAILED` carries any sub-reason.
- Whether a repeated `order_id` really is idempotent (the stub says so; Orange has not).
- The production `{env}` path segment and host for Cameroon.
- Whether `transactionstatus` stays queryable indefinitely.
- The transfer product: which one, endpoint, body, credential and amount rules. This unblocks `orange_money::refund`.
- The 401, re-mint, retry path. Only the token endpoint's own 401 is tested.

Notifications: [the callback questions](/rails/orange-money-callback-questions).
