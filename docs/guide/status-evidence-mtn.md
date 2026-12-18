---
title: MTN sandbox evidence
description: Over seven EUR payments succeeded against MTN's real sandbox on 2026-09-15.
status: partial
sources:
  - docs/status/providers.md
skills:
  - vpay-docs-status
---

# MTN sandbox evidence {#the-one-real-rail-call}

Part of [Sandbox evidence](/guide/status-evidence).

Over seven EUR `mtn_momo` payments succeeded against **MTN's real sandbox** during testing on 2026-09-15. The first recorded intent, `pi_xxd2xj1e914e16c6m63gezag`, reached `succeeded` after the worker's authenticated status query reported its charge paid.

Valantine Suh (@Valsuh45), who performed the tests, confirmed the corrected count on 2026-10-20. vpay's record had reported one payment, and until later that day named the maintainer as tester. This corrects the historical evidence; it is not a new run.

The payer number was an MTN-sandbox test MSISDN the sandbox settles by itself. No handset was prompted and **no money moved**.
