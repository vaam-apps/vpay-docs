---
title: "Customers: status in this release"
description: What of the Customer object is built, partial or not built.
status: built
sources:
  - docs/flows/customers.md
skills:
  - vpay-customers
---

# Status in this release

Part of [Customers](/api/customers).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Routes, object, address and GPS | <Status s="built" /> | 28 cases in `customers.rs`, real Postgres |
| Erasure through a checkout session | <Status s="built" /> | ADR-0027; the database scan seeds the session-only shape |
| Erasure, both shapes, every stored copy | <Status s="built" /> | `an_erasure_leaves_no_payer_identifier_in_any_column_of_any_table` |
| Events (`created`, `updated`, `deleted`) | <Status s="built" /> | asserted at the `events` row; only `customer.created` reached a test receiver |
| Retention sweep | <Status s="built" /> | real worker loop, test-controlled horizon; no vpay has run twelve months |
| SDK customer methods | <Status s="partial" /> | at parity in both SDKs; every server in their cases is a stub |
| Erasing the merchant's own copy | <Status s="not-built" /> | cannot be built |

The full record is [docs/flows/customers.md § Status](vpay:docs/flows/customers.md#status).

## Go deeper

- [Customers](vpay:docs/flows/customers.md)
- Related: [Account-holder lookup](/rails/account-holder-lookup), a stateless name check that is not a customer
- Skill: [vpay-customers](skill:vpay-customers)
