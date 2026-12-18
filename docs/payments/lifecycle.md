---
title: Payment lifecycle
description: A PaymentIntent is one attempt to collect one amount from one payer, with one charge forever.
status: partial
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# Payment lifecycle

A PaymentIntent is vpay's record of one attempt to collect one amount from one payer. It follows Stripe's shape, but on mobile money the rail may take minutes or hours to answer, and the Cameroon rails involve the payer in two different ways. The rule holding the design together: **one charge per intent, forever**. Agents load [vpay-payments](skill:vpay-payments).

- [Two flow shapes](/payments/lifecycle-flows)
- [States](/payments/lifecycle-states) and [what drives them](/payments/lifecycle-rules)
- [A redirect intent settles from requires_action](/payments/lifecycle-redirect-state)
- [One charge per intent](/payments/lifecycle-one-charge)
- [Which rail a confirm reaches](/payments/lifecycle-routing)
- [Push sequence](/payments/lifecycle-push) and [redirect sequence](/payments/lifecycle-redirect)
- [What confirm can answer](/payments/lifecycle-confirm)
- [What each status means to a merchant](/payments/lifecycle-statuses)
- [What can go wrong](/payments/lifecycle-problems)
- [Where this has run](/payments/lifecycle-evidence) and [status](/payments/lifecycle-status)
