---
title: "Dashboard: the rules VP-6b's pages inherit"
description: The rules about absence the deleted screens were held to.
status: partial
sources:
  - docs/flows/dashboard/slice-1-gaps.md
  - docs/flows/webhooks.md
  - docs/flows/dashboard/status-built-and-not-built.md
skills:
  - vpay-dashboard
---

# The rules VP-6b's pages inherit {#the-rules-vp-6bs-pages-inherit}

Part of [The staff dashboard](/dashboard/). The deleted screens were held to rules about **absence**, recorded in vpay's [slice-1 gaps](vpay:docs/flows/dashboard/slice-1-gaps.md), and VP-6b's list of end-to-end cases to restore includes them:

- the payer's masked phone is always a dash, because nothing writes `charges.payer_ref_masked`, and never falls back to the unmasked value;
- the payments list shows no page count, because its route returns cursors and `has_more`, never a total;
- an unknown status renders as text, not as a coloured pill;
- the event timeline names the two event types nothing writes, `payment_intent.created` and `payment_intent.processing` (see [Webhooks](/api/webhooks));
- a refused read is never drawn as an empty list or as `0`.
