---
title: Which rail can produce which code, continued
description: Payee, provider and unmapped codes.
status: partial
sources:
  - docs/flows/adapter-notchpay.md

skills:
  - vpay-mtn-momo
---

# Which rail can produce which code, continued

Part of [Which rail can produce which code](/payments/failures-by-rail).

- **`invalid_payee`**: MTN `PAYEE_NOT_FOUND`.
- **`payee_account_blocked`**: MTN `PAYEE_NOT_ALLOWED_TO_RECEIVE`.
- **`provider_account_blocked`**: MTN `NOT_ALLOWED` or HTTP 401/403; Orange and Notch Pay HTTP 401/403.
- **`provider_unavailable`**: MTN `SERVICE_UNAVAILABLE` on a `FAILED` body; Notch Pay a `409` on initialize with no submit ever made (ADR-0032).
- **`provider_error`**: MTN anything unmapped; Orange `FAILED` or anything unmapped; Notch Pay `failed`, `rejected`, any other `400` or `422` on initialize or process.

† `SENDER_ACCOUNT_NOT_ACTIVE` and `COULD_NOT_PERFORM_TRANSACTION` are **not** in MTN's published `ErrorReason` enum. Both are mapped anyway and declared as unpublished reasons in the adapter.

Why so few: [Orange](/payments/failures-orange), [Notch Pay](/payments/failures-notchpay).
