---
title: What else an operator takes on with Notch Pay
description: Webhook checks, licence, natural persons and fraud rejection.
status: partial
sources:
  - docs/flows/adapter-notchpay.md

skills:
  - vpay-notchpay
---

# What else an operator takes on with Notch Pay

Part of [The Notch Pay production risk](/rails/notchpay-risk).

Also taken on: a webhook is checked only where the Hash Key is configured, and the check has never met one Notch Pay sent ([signatures](/rails/notchpay-signatures#webhook-signatures)); no Notch Pay page names a licence or regulator; the merchant agreement reserves the service to natural persons; and Notch Pay's fraud system rejects some payments outright.
