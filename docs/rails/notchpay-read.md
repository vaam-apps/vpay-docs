---
title: The Notch Pay status read
description: Addressed by trx, with trxref checked, and a lost reference goes to a person.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
skills:
  - vpay-notchpay
---

# The Notch Pay status read

Part of [the push payment](/rails/notchpay-payment). The read is `GET /payments/{notchpay_reference}`, and its answer must name the charge's own reference as `trxref`, or it is `Malformed`. A charge holding no `notchpay_reference` needs an operator (`NeedsReconciliation`) before any request: that is key material vpay lost, never `NotFound`.

Notch Pay's specification shows vpay's own reference in those paths. The sandbox answered `404` "Payment Not Found" to every process and read by it, and accepted only its own `trx.…`. In all six runs the charge held its `trx.test_…` after submit and every read by it was answered.

A success with no `id` records Notch Pay's `trx.…` as the provider transaction id, since the sandbox's answers carry no `id`.
