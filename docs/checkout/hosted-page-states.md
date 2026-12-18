---
title: What the checkout page shows
description: The reducer's states and their transitions.
status: built
sources:
  - docs/flows/hosted-checkout/state-machine-and-outcomes.md
skills:
  - vpay-checkout
---

# What the page shows

Part of [the hosted page](/checkout/hosted-page). `frontends/apps/checkout` keeps its logic in a pure reducer, with no `fetch`, timer or DOM, so every transition is a unit test. The state names are the reducer's own.

![The hosted page's states and transitions](/images/checkout-hosted-states.svg){.diagram}

From `loading`:

- `error`: credentials missing (invalid link).
- `refused`: framed wrongly, or no rail this page can drive.
- `expired`: session past its horizon.
- `outcome`: session already finished.
- `waiting`: intent already processing (a reload).
- `resume_redirect`: payer abandoned the rail page.
- `select_rail`: intent offers more than one rail.
- `collect_msisdn`: only MTN on offer.
- `ready_redirect`: only Orange on offer.

Then:

- `select_rail` goes to `collect_msisdn` (MTN, push) or `ready_redirect` (Orange, redirect).
- `collect_msisdn` goes to `confirming`, then `waiting`.
- `ready_redirect` goes to `redirecting` on confirm. `resume_redirect` goes there when the payer presses the button. `redirecting` ends at the rail's own page.
- `waiting` goes to `outcome` when the poll reaches `succeeded`, `failed` or `canceled`.
- `outcome` goes to `forwarding` when the payer presses Back to merchant.
