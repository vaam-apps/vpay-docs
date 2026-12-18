---
title: The Orange payer window
description: How long Orange's hosted page lasts is unknown; the stub's timing is invented.
status: unproven
sources:
  - docs/flows/adapter-orange-money.md
skills:
  - vpay-orange-money
---

# The Orange payer window

Part of [Orange Money](/rails/orange-money). How long Orange's real hosted page gives a payer, and what `transactionstatus` answers while they are on it, is **unknown** (item 9 on vpay's "to confirm" list). The adapter does not need to know: both early statuses are `Pending`, and the [poll ladder](/payments/reconciler) is indifferent to how many rungs it spends there.

The WireMock stub has its own invented timing so a browser demo can finish: one `PENDING` from the submit, four more once a payer loads the stub page (about 105 seconds on the worker's ladder), then `EXPIRED`. **None of those numbers is a fact about Orange.**

The stub's hosted page (`/stub-hosted-page/{pay_token}`) is also vpay's own. It renders a Pay link and a Cancel link so Cypress can drive the redirect leg. Its Cancel arms `EXPIRED`, because Orange's five documented statuses contain no `CANCELLED`.
