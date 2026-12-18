---
title: "Invoices: the state machine"
description: The five statuses, which are terminal, and what enforces them.
status: built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# The state machine

Part of [Invoices](/api/invoices).

![Invoice states: draft to open by finalize, open to paid, void or uncollectible](/images/api-invoice-states.svg){.diagram}

`paid`, `void` and `uncollectible` are terminal: nothing in vpay moves an invoice out of them.

`open → paid` has two writers: the settlement of a succeeded intent, and an [out-of-band payment](/api/invoices-out-of-band). Both are compare-and-swaps on `open` with no live intent attached, so the two cannot both win.

**Finalize** takes the next number under a row lock, freezes the lines and sums `amount_due` once. A draft with no lines is a `400`.

Only a draft can be edited, have lines added, or be deleted. An issued invoice is **voided**, never deleted, and keeps its number.

## What enforces it

None of these is a validation function:

- a CHECK closing the five labels;
- every transition written as a compare-and-swap on the current status, where "matched no row" _is_ the refusal;
- five multi-column CHECKs (`number_is_assigned_at_finalize`, `paid_means_nothing_remaining`, `only_a_live_invoice_has_an_intent`, `amounts_add_up`, `amount_is_the_product`) that make the combinations a broken transition would produce unstorable.
