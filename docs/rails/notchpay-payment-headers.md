---
title: Notch Pay request headers and Malformed answers
description: Keys on every call, no redirects, and a first answer checked for the charge's reference.
status: partial
sources:
  - docs/flows/adapter-notchpay.md

skills:
  - vpay-notchpay
---

# Notch Pay request headers and Malformed answers

Part of [The Notch Pay push payment](/rails/notchpay-payment).

Every call carries `Authorization: <public_key>`, `X-Grant: <private_key>` and the configured request deadline, and the client follows no redirect. A first answer with no Notch Pay reference, or whose `trxref` is not this charge's, is `Malformed`, and nothing is sent to the payer.
