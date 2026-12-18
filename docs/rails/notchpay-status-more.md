---
title: Notch Pay status, the rest
description: Refunds, and where the rail is wired.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md

skills:
  - vpay-notchpay
---

# Notch Pay status, the rest

Part of [Notch Pay status in this release](/rails/notchpay-status).

- **`refund`.** <Status s="not-built" /> `NotImplemented`; the sandbox answered `403`.
- **Wired into compose, demo or e2e.** <Status s="not-built" /> The block in `config/application.yml` is commented out. Real runs used the `notchpay-sandbox` profile on the maintainer's machine.
