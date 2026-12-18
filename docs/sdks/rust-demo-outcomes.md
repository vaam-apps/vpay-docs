---
title: "Rust SDK: the demo's six payments"
description: The six payments of merchant-demo, and how each outcome is chosen at the stub.
status: built
sources:
  - examples/merchant-demo
  - docs/runbooks/demo.md
skills:
  - vpay-sdks
---

# The six payments

Part of [The demo](/sdks/rust-demo).

<!-- prettier-ignore -->
| # | Rail | Outcome | Settles to | `failure_code` |
| --- | --- | --- | --- | --- |
| 1 | `mtn_momo` | payer approves | `succeeded` | none |
| 2 | `mtn_momo` | no balance | `requires_payment_method` | `insufficient_funds` |
| 3 | `mtn_momo` | prompt expires | `requires_payment_method` | `payer_timeout` |
| 4 | `orange_money` | payer completes the page | `succeeded` | none |
| 5 | `orange_money` | page expires | `requires_payment_method` | `payer_timeout` |
| 6 | `orange_money` | rail refuses, undocumented reason | `requires_payment_method` | `provider_error` |

Nothing in the program tells vpay what should happen. Each outcome is selected at the WireMock stub by a field a merchant genuinely controls: the MSISDN on MTN, the amount on Orange.

It is a real run of real code against stub rails: no money moves. See the [demo runbook](/operate/runbooks-self-hosted#demo).
