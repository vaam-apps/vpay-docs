---
title: "Runbooks: Notch Pay sandbox, keys and TLS"
description: Test keys only, and a TLS-intercepting proxy.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md
skills:
  - vpay-ops
---

# Test keys, and TLS

Part of [Test Notch Pay against its sandbox](/operate/runbooks-notchpay-sandbox).

- Test keys only: boot refuses a key with neither `test.` nor `test_` outside livemode. Keep them in an env file outside the repository, and never paste one anywhere.
- vpay trusts only its vendored root certificates and ignores proxy variables, so a TLS-intercepting proxy stops every call. The probe alone accepts an extra CA bundle, for a Claude Code cloud session only; vpay itself never does.
