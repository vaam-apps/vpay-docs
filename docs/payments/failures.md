---
title: Failure codes
description: Eleven codes owned by vpay's core replace each rail's own error strings.
status: partial
sources:
  - docs/flows/failures.md
skills:
  - vpay-payments
---

# Failure codes

When a rail declines, the merchant sees a **`FailureCode`**, not MTN's, Orange's or Notch Pay's error string: a closed vocabulary of eleven codes, into which each adapter maps its rail's reasons. It does not grow when a rail is added. Agents load [vpay-payments](skill:vpay-payments).

- `insufficient_funds`: not enough balance. Payer; new intent.
- `payer_timeout`: never approved in time. Payer; new intent.
- `payer_declined`: actively rejected the prompt. Payer; new intent.
- `invalid_payer`: identifier not valid on this rail. Payer or merchant; **no**, fix the number.
- `payer_limit_reached`: wallet or KYC-tier limit. Payer; retry later.
- `payer_account_blocked`: payer account not active. Payer; no.
- `invalid_payee`: merchant's receiving account invalid. Merchant config; no.
- `payee_account_blocked`: merchant's receiving account not active. Merchant config; no.
- `provider_account_blocked`: **your** partner account is blocked. **Page yourself**; no.
- `provider_unavailable`: rail down or timing out. You; retry later.
- `provider_error`: unmapped, carries the raw reason. Investigate; unknown.

"New intent" is literal: [a retry is a new PaymentIntent](/payments/lifecycle-one-charge).

More: [how a rail's answer becomes a code](/payments/failures-mapping), [which rail produces which code](/payments/failures-by-rail), [status](/payments/failures-status).
