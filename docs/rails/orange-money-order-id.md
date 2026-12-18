---
title: Does the Orange notification carry order_id
description: If it does not, every real Orange callback is refused.
status: unproven
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md

skills:
  - vpay-orange-money
---

# Does the Orange notification carry order_id

Part of [Open questions about Orange's notification](/rails/orange-money-callback-questions).

- **Whether it carries `order_id` at all.** `parse_callback` _requires_ one and answers `Malformed` without it, which the route turns into a `400` and a warning. Third-party sources (a Mali integration quoting a real body, and community libraries for other countries) describe the body as `status`, `notif_token` and `txnid`, with no `order_id`. None is Orange Cameroun or Orange's specification, so vpay changed nothing. If they are right for Cameroon, **every real Orange callback is refused**. That costs latency only: the worker's `transactionstatus` read resolves the charge at its next rung either way. Fixing it is not a one-line relaxation, because the callback would have to name the charge some other way.
- Whether Orange resends a refused or unanswered notification. No official source says, and third-party claims contradict each other. Nothing here assumes Orange retries.

More: [the notif_token comparison](/rails/orange-money-notif-token).
