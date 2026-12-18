---
title: "Runbooks: Notch Pay sandbox, Part B"
description: vpay itself, three payments, B3b and B4.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md
skills:
  - vpay-ops
---

# Part B

Part of [Test Notch Pay against its sandbox](/operate/runbooks-notchpay-sandbox). **Part B** runs vpay itself with `--profile notchpay-sandbox` (still `livemode: false`) and takes three sandbox payments through the adapter: one that succeeds, one that fails, and one that collects less than was asked. That third must never reach `succeeded` or `requires_payment_method`; since v0.11.0 the worker escalates it to `unresolved` on its first read.

**B3b** takes the other three outcome numbers through: an MTN timeout, an MTN cancel and an Orange success. **B4** registers vpay's webhook endpoint on the account, one `POST /webhooks` that Notch Pay keeps until someone deletes it in the dashboard; the profile ships with `register: check` so that nothing else creates one. Since v0.12.0 no deployment registers one unless told to, and the runbook says to run B4 only to measure it again, on the maintainer's approval.
