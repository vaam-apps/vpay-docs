---
title: Account-holder lookup metrics
description: One counter, with no label that could identify a person.
status: built
sources:
  - docs/flows/account-holder-lookup.md
skills:
  - vpay-customers
---

# Account-holder lookup metrics

Part of [Account-holder lookup](/rails/account-holder-lookup). `vpay_account_holder_lookups_total{outcome}` counts one outcome per lookup: `found`, `not_found`, `unsupported` or `error`. No label carries the number, the name, the merchant or even the rail: a Prometheus label is retained and shipped wherever the scrape goes, which would make it the stored record rule 2 refuses. A malformed `msisdn` currently counts as `error`. The rail call also appears on `vpay_provider_requests_total{operation="account_holder_name"}`.
