---
title: "Invoices: paying"
description: What POST /v1/invoices/{id}/pay does on a market with no stored payment methods.
status: built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# Paying, on a market with no stored payment methods

Part of [Invoices](/api/invoices).

Stripe's `pay` charges a card already on file. On mobile money there is nothing on file: a payment is a payer approving a prompt on their own handset. So vpay's `POST /v1/invoices/{id}/pay` does something different.

![Paying an invoice: mint an intent, create a hosted session, attach, answer with the URL, settle](/images/api-invoice-pay.svg){.diagram}

The merchant sends `hosted_invoice_url` to the payer, who pays on the existing checkout page.

Paying an invoice is exactly as proven as the rails are. Apart from the MTN sandbox testing, where over seven payments succeeded, and three payments through Notch Pay's sandbox, every rail call vpay has made went to a WireMock stub.

The rules of `pay` are on [Paying: the rules](/api/invoices-pay-rules).
