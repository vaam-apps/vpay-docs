---
title: Notch Pay parts not yet met
description: Two-step submit, channels, wrong network and production.
status: unproven
sources:
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
skills:
  - vpay-notchpay
---

# Notch Pay parts not yet met

Part of [status](/rails/notchpay-status).

- **The two-step submit (ADR-0032).** <Status s="unproven" /> Proven against WireMock and a real Postgres, each guard mutation-checked. vpay's two port calls have not met Notch Pay. The probe measured its side on 2026-10-23: an unprocessed payment stays `pending` at least an hour, and a process 300 s late completes.
- **`cm.mtn` and `cm.orange` channels.** <Status s="unproven" /> Proven against WireMock by the stub's request journal. vpay has not sent either. The probe ran every outcome number on both on 2026-10-23.
- **A wrong-network number is `invalid_payer`.** <Status s="unproven" /> Proven against WireMock by `notchpay_a_number_on_the_other_network_is_an_invalid_payer`. Not sent to Notch Pay.
- **Production and a live key.** <Status s="unproven" /> Never called. A live key's prefix is a written question to Notch Pay.
