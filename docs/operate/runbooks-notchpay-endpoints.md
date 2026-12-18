---
title: "Runbooks: Notch Pay sandbox, endpoints and A8"
description: Delete API-created endpoints, and measure the route that delivers.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md
skills:
  - vpay-ops
---

# Endpoints, and A8

Part of [Test Notch Pay against its sandbox](/operate/runbooks-notchpay-sandbox).

- **Delete any API-created endpoint before running payments.** In the 2026-10-23 run the endpoint `webhook-receive` created could not be read, repaired or deleted through the API (`404`), and every payment processed after it existed stayed `processing`. Delete it in the dashboard, by the id the probe printed, and run `read` first to confirm the list is empty.
- **A8 measures the route that delivers**: an endpoint added by hand in the dashboard. The probe's `dashboard-deliveries` phase creates and deletes no endpoint; it makes two payments, waits, and lists the endpoints again, and `verify-signature` checks each recorded body against its header.
