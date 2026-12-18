---
title: The Notch Pay sandbox callback profile
description: The sandbox profile sets register check, and registering is an unrun step.
status: unproven
sources:
  - config/application-notchpay-sandbox.yml

skills:
  - vpay-notchpay
---

# The Notch Pay sandbox callback profile

Part of [Notch Pay callback register modes](/rails/notchpay-callbacks-modes).

The sandbox profile, `config/application-notchpay-sandbox.yml`, sets `register: check`, so a worker started for the sandbox runbook lists and never creates. Registering is a step of its own, B4, which has not been run. **vpay's registration is proven against a WireMock Notch Pay and a real Postgres, including that an unset `register` sends nothing, and has never run against a real Notch Pay account.**
