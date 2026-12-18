---
title: Which rail can produce which code
description: MTN can produce all eleven codes, Orange three, Notch Pay six.
status: partial
sources:
  - docs/flows/adapter-mtn-momo.md
  - docs/flows/adapter-orange-money.md
skills:
  - vpay-mtn-momo
---

# Which rail can produce which code

Part of [Failure codes](/payments/failures). The vocabulary says what a code **means**, not whether anything can **produce** it. MTN can produce all eleven, Orange three, Notch Pay six (Notch Pay's from stubs only).

- **`insufficient_funds`**: MTN `NOT_ENOUGH_FUNDS`.
- **`payer_timeout`**: MTN `COULD_NOT_PERFORM_TRANSACTION` or `EXPIRED`; Orange `EXPIRED`; Notch Pay `expired` or `abandoned`.
- **`payer_declined`**: MTN `PAYMENT_NOT_APPROVED` or `APPROVAL_REJECTED`; Notch Pay `canceled`.
- **`invalid_payer`**: MTN `PAYER_NOT_FOUND`; Notch Pay a `422` on process naming `phone` alone.
- **`payer_limit_reached`**: MTN `PAYER_LIMIT_REACHED`.
- **`payer_account_blocked`**: MTN `SENDER_ACCOUNT_NOT_ACTIVE` †.

Continued: [payee and provider codes](/payments/failures-by-rail-more).
