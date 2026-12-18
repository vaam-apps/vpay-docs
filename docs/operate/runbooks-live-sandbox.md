---
title: "Runbooks: live sandbox test"
description: A payment against MTN's real sandbox on your own machine.
status: partial
sources:
  - docs/runbooks/live-sandbox-test.md
skills:
  - vpay-ops
---

# Live sandbox test {#live-sandbox-test}

Part of [Runbooks: running it yourself](/operate/runbooks-self-hosted). **When:** reproducing a payment against **MTN's real sandbox** on your own machine: server, worker, payer page and dashboard.

- Runs the binaries with `--profile live` (still `livemode: false`) against a local Postgres, with your own MTN Collections sandbox credentials.
- The currency is **EUR**: MTN's sandbox rejects XAF. The test MSISDN `46733123454` auto-settles, so no handset is prompted.
- The worker's authenticated status query is what settles the charge, not the callback.

_Evidence:_ the first page whose commands ran against a real rail, on 2026-09-15, when `/v1` still took a bearer token. Its commands now generate vpay's response keys and the merchant's Ed25519 seed for the signed `/v1`, and that version has not been re-run against the sandbox. The live profile writes no staff sign-in, so its dashboard step is the break-glass key. It is not evidence of MTN production, Orange, refunds or a cluster. [docs/runbooks/live-sandbox-test.md](vpay:docs/runbooks/live-sandbox-test.md) · background: [MTN MoMo](/rails/mtn-momo)
