---
title: "Runbooks: demo, continued"
description: The transcript, the signed reads and the dashboard.
status: partial
sources:
  - docs/runbooks/demo.md
skills:
  - vpay-ops
---

# The demo, continued

Part of [Demo](/operate/runbooks-demo).

- Its output is a pasted real run, and it found a real confirm/worker race that was then fixed. The transcript predates the signed `/v1`; the walkthrough now opens with a signed read, a bearer token refused and the coarse unsigned `401`, which hold because the demo overlay runs `auth.methods: [keypair, hmac_webhooks, human_login]` and so permits no merchant token.
- The dashboard signs a staff member in with a password (`just demo-staff` creates one) on `http://localhost:3000`, and lands on an account page: it shows no payments until VP-6b. Reading the shop's payments by hand is the break-glass, a paired console key.
