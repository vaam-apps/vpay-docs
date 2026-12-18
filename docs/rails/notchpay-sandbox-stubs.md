---
title: Notch Pay in the stacks
description: The conformance row is a stub, and the rail is not wired into compose, demo or e2e.
status: partial
sources:
  - docs/status/providers.md

skills:
  - vpay-notchpay
---

# Notch Pay in the stacks

Part of [What the Notch Pay sandbox runs covered](/rails/notchpay-sandbox).

The shared conformance suite's `notchpay` row still runs against a WireMock stub. The rail is not in the compose, demo or e2e stacks: `config/application.yml` carries its block **commented out**.
