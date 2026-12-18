---
title: MTN failure mapping
description: MTN's reason codes and the vpay failure code each becomes.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md
skills:
  - vpay-mtn-momo
---

# MTN failure mapping

Part of [MTN MoMo](/rails/mtn-momo). MTN reports why a charge failed in `reason.code`. vpay's table is checked against the seventeen-value `ErrorReason.code` enum on MTN's developer portal.

- `NOT_ENOUGH_FUNDS`: `insufficient_funds`.
- `COULD_NOT_PERFORM_TRANSACTION` †, `EXPIRED`: `payer_timeout`.
- `PAYMENT_NOT_APPROVED`, `APPROVAL_REJECTED`: `payer_declined`.
- `PAYER_NOT_FOUND`: `invalid_payer`.
- `PAYER_LIMIT_REACHED`: `payer_limit_reached`.
- `SENDER_ACCOUNT_NOT_ACTIVE` †: `payer_account_blocked`.
- `PAYEE_NOT_FOUND`: `invalid_payee`.
- `PAYEE_NOT_ALLOWED_TO_RECEIVE`: `payee_account_blocked`.
- `NOT_ALLOWED`: `provider_account_blocked`.
- `SERVICE_UNAVAILABLE` or 503: `provider_unavailable`.
- Anything else: `provider_error`, carrying MTN's own word.

† Not in MTN's published enum; kept and declared as unpublished. `TRANSACTION_CANCELED` stays `provider_error` on purpose: MTN does not say _who_ cancels, and vpay will not tell a buyer they declined on the strength of a verb. With these rows MTN can produce all eleven of vpay's [failure codes](/payments/failures).

Every row is driven against WireMock (`a_declined_charge_maps_to_the_documented_failure_code`). That proves the mapping, not the rail: **no charge decline has ever been observed from MTN**.

More: [HTTP 500s and what can go wrong](/rails/mtn-momo-problems).
