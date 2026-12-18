---
title: Push rails persist the reference before submit
description: MTN MoMo answers 202 with no id, so vpay writes first and calls second.
status: partial
sources:
  - docs/reference/vpay-api/confirm-path.md
skills:
  - vpay-reconciler
---

# Push rails (MTN MoMo): persist the reference before submit

Part of [Crash safety](/payments/crash-safety). MTN acknowledges `requesttopay` with **202 and an empty body**. The id _is_ the `X-Reference-Id` vpay sent, and the handset prompts before vpay knows the request succeeded. Send a reference, crash before writing it down, and you have a payment you can never observe. So confirm writes first:

![Push rail: three kill points between the commit and the answer](/images/payments-crash-safety-push.svg){.diagram}

1. mint the `provider_reference_id`;
2. **commit** the charge in `submitting` with that reference, with its `poll_charge` job, in one transaction;
3. insert a `provider_requests` row with `status_code IS NULL`, "about to send";
4. call the adapter's `submit`;
5. record what came back on that row, and move the charge to `submitted`.

Kill points: (1) the charge is durable but has no `provider_requests` row; (2) the request is sent and the answer never recorded; (3) the answer is recorded and the charge is still `submitting`.

More: [accepted and declined submits](/payments/crash-safety-decline-order).
