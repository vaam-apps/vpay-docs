---
title: "Invoices: the rules of pay"
description: The URLs pay needs, what the payer sees, and why one payment at a time.
status: built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# Paying: the rules

Part of [Paying](/api/invoices-pay).

- **It needs `success_url` and `cancel_url`**, because a hosted session does. They can be sent on the request or configured once per merchant. A request's own values always win, and with neither there is one `400` naming both. vpay never invents a return page.

```yaml
merchant_clients:
  - client_id: acme-cameroon
    merchant_id: acme-cameroon-tenant
    invoices:
      success_url: https://shop.acme.example/invoice-paid
      cancel_url: https://shop.acme.example/invoice-cancelled
```

- **No invoice page.** The payer sees the existing checkout page: merchant name and amount. The invoice number is in the intent's `description` but **the page does not show it**, which is a recorded gap.
- **Paid in the settlement transaction**, not afterwards, so there is no window where the intent is `succeeded` and the invoice still says money is owed.
- **A failed intent leaves the invoice `open`** and emits nothing about the invoice. The merchant hears `payment_intent.payment_failed`.
- **One payment at a time.** While an attached intent is not `canceled`, `pay`, `void` and `mark_uncollectible` are `409`. Cancel the intent to get them back. Partial payments are out of scope, enforced by the database.
