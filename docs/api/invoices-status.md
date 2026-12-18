---
title: "Invoices: status in this release"
description: What of invoices is built, unproven or not built.
status: built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# Status in this release

Part of [Invoices](/api/invoices).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Routes, state machine, numbering | <Status s="built" /> | cases in `invoices.rs` against a real Postgres |
| Paid out of band | <Status s="built" /> | thirteen more cases in `invoices.rs`; both SDKs' live suites |
| Paid inside the settlement transaction | <Status s="built" /> | `apply_succeeded_pays_the_invoice_the_intent_was_for` and its aborted twin |
| Both merchant SDKs | <Status s="built" /> | stub-backed wire tests plus a live suite each, in CI's `e2e` job |
| Paying through a real rail | <Status s="unproven" /> | the rails behind `pay` are WireMock stubs |
| Refund accounting (`amount_refunded`) | <Status s="unproven" /> | tested at the database; no shipping path reaches it |
| PDF, e-mail, tax, dunning, subscriptions | <Status s="not-built" /> | [listed here](/api/invoices-not-built) |

The full record is [docs/flows/invoices.md § Status](vpay:docs/flows/invoices.md#status).

## Go deeper

- [Invoices: object model, state machine, paying, refunds](vpay:docs/flows/invoices.md)
- [The invoice object in the API reference](vpay:docs/api/README.md)
- Related: [Customers](/api/customers), [Hosted checkout](/checkout/hosted)
