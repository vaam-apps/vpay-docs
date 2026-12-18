---
title: "Invoices: what is not built"
description: The invoice features vpay does not have.
status: not-built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# What is not built

Part of [Invoices](/api/invoices).

- No PDF, no e-mail, no hosted invoice page: `hosted_invoice_url` is a checkout session.
- No taxes, discounts or credit notes; no subscriptions or recurring invoices.
- No dunning, reminders or automatic `uncollectible`: `due_date` is read by nothing.
- No partial payments; no invoice screen in the dashboard.
- No operator path to record an out-of-band payment, no verification of one, no automatic matching of a bank transfer to an invoice, and no undo.
- No invoice cases in the `stripe` compatibility suite, and no browser test from an invoice to a paid charge.
- Amounts above `2^53 - 1` minor units cannot be finalized.
