---
title: "Runbooks: running it yourself"
description: The runbooks for running vpay yourself.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/runbooks/callback-endpoints.md
  - docs/runbooks/checkout.md
  - docs/runbooks/demo.md
  - docs/runbooks/demo/what-it-proves.md
  - docs/runbooks/deploy-and-rollback.md
  - docs/runbooks/live-sandbox-test.md
  - docs/runbooks/migrations.md
  - docs/runbooks/notchpay-sandbox-test.md
  - docs/runbooks/provider-error-rate.md
  - docs/runbooks/release.md
  - docs/runbooks/restore-from-backup.md
  - docs/runbooks/rotate-rail-credentials.md
  - docs/runbooks/rotate-signing-key.md
  - docs/runbooks/unresolved-charges.md
  - docs/runbooks/webhook-delivery-failures.md
  - docs/runbooks/worker-queue.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - deploy/helm/vpay/ci/prometheusrule.test.yaml
skills:
  - vpay-ops
  - vpay-docs-status
  - vpay-troubleshooting
---

# Runbooks: running it yourself

Part of [Runbooks](/operate/runbooks).

## Running it yourself

### Demo

**When:** bringing vpay up from nothing on one machine and walking payments
through both rails.

- `just demo` generates throwaway keys (since <Release /> also vpay's two
  response keys and each merchant's Ed25519 signing key), builds the images, and
  boots nine
  services — Postgres, three WireMock hosts (MTN, Orange, the webhook receiver),
  the server, the worker, vpay's checkout page, the demo shop and the dashboard
  — then runs `examples/merchant-demo`: six payments, every outcome each rail
  documents, each walked to its signed webhook.
- `just demo-down` removes containers **and** volumes.
- Its output is a pasted real run, and it found a real confirm/worker race that
  was then fixed. The transcript predates the signed `/v1`; the walkthrough now
  opens with a signed read, a bearer token refused and the coarse unsigned
  `401`, which hold because the demo overlay runs
  `auth.methods: [keypair, hmac_webhooks, human_login]` and so permits no
  merchant token.
- The dashboard signs a staff member in with a password (`just demo-staff`
  creates one) on `http://localhost:3000`, and lands on an account page: it
  shows no payments until VP-6b. Reading the shop's payments by hand is the
  break-glass, a paired console key.

_What it does not prove:_ anything about MTN or Orange — both rails are
WireMock. No money moved. [docs/runbooks/demo.md](vpay:docs/runbooks/demo.md) ·
[what it proves](vpay:docs/runbooks/demo/what-it-proves.md) · see also
[Quickstart](/guide/quickstart)

### Checkout

**When:** integrating vpay's own payment page, hosted or embedded, using
`examples/shop` as the worked example.

- Hosted: create an intent, then a Checkout Session, redirect to `session.url`.
  Embedded: frame vpay's page from an origin listed in `checkout_origins`.
- **Mark an order paid from the signed webhook only**, never from the return
  page.
- An unregistered origin is refused; the runbook shows how to see it.

_Evidence:_ its buying flow is driven end to end in a real browser by Cypress
against the demo stack; its `docker compose` and `psql` checks are not.
[docs/runbooks/checkout.md](vpay:docs/runbooks/checkout.md) · background:
[Hosted checkout](/checkout/hosted)

### Live sandbox test

**When:** reproducing a payment against **MTN's real sandbox** on your own
machine — server, worker, payer page and dashboard.

- Runs the binaries with `--profile live` (still `livemode: false`) against a
  local Postgres, with your own MTN Collections sandbox credentials.
- The currency is **EUR**: MTN's sandbox rejects XAF. The test MSISDN
  `46733123454` auto-settles, so no handset is prompted.
- The worker's authenticated status query is what settles the charge, not the
  callback.

_Evidence:_ the first page whose commands ran against a real rail, on
2026-09-15, when `/v1` still took a bearer token. Its commands now generate
vpay's response keys and the merchant's Ed25519 seed for the signed `/v1`, and
that version has not been re-run against the sandbox. The live profile writes no
staff sign-in, so its dashboard step is the break-glass key. It is not evidence
of MTN production, Orange, refunds or a cluster.
[docs/runbooks/live-sandbox-test.md](vpay:docs/runbooks/live-sandbox-test.md) ·
background: [MTN MoMo](/rails/mtn-momo)

### Test Notch Pay against its sandbox

**When:** taking the `notchpay` rail to **Notch Pay's real sandbox**, with a
Notch Pay test-mode account.

- **Part A** is a probe, `cargo build -p vpay-notchpay --example sandbox_probe`,
  that asks Notch Pay's sandbox the open questions and writes a redacted report.
  It runs in phases: a read-only one first, then payments, then webhooks, and
  a read-only `search` phase that looks a payment up by reference. **A7**
  adds four more: `two-step` (initialize now, process later), `channels`
  (every outcome number on `cm.mtn` and `cm.orange`), `webhook-receive` (one
  endpoint at a URL you can read) and `webhook-update`.
- **Part B** runs vpay itself with `--profile notchpay-sandbox` (still
  `livemode: false`) and takes three sandbox payments through the adapter: one
  that succeeds, one that fails, and one that collects less than was asked. That
  third must never reach `succeeded` or `requires_payment_method`; since
  v0.11.0 the worker escalates it to `unresolved` on its first read. **B3b**
  takes the other three outcome numbers through: an MTN timeout, an MTN cancel
  and an Orange success. **B4** registers vpay's webhook endpoint on the
  account, one `POST /webhooks` that Notch Pay keeps until someone deletes it in
  the dashboard; the profile ships with `register: check` so that nothing else
  creates one. Since v0.12.0 no deployment registers one unless told to, and
  the runbook says to run B4 only to measure it again, on the maintainer's
  approval.
- **Delete any API-created endpoint before running payments.** In the 2026-10-23
  run the endpoint `webhook-receive` created could not be read, repaired or
  deleted through the API (`404`), and every payment processed after it existed
  stayed `processing`. Delete it in the dashboard, by the id the probe printed,
  and run `read` first to confirm the list is empty.
- **A8 measures the route that delivers**: an endpoint added by hand in the
  dashboard. The probe's `dashboard-deliveries` phase creates and deletes no
  endpoint; it makes two payments, waits, and lists the endpoints again, and
  `verify-signature` checks each recorded body against its header.
- Test keys only: boot refuses a key with neither `test.` nor `test_` outside
  livemode. Keep them in an env file outside the repository, and never paste
  one anywhere.
- vpay trusts only its vendored root certificates and ignores proxy variables,
  so a TLS-intercepting proxy stops every call. The probe alone accepts an extra
  CA bundle, for a Claude Code cloud session only; vpay itself never does.

_Evidence:_ written on 2026-10-20. **Part A ran against Notch Pay's sandbox on
2026-10-21**, from a cloud session with the probe's cloud-only `--ca-bundle`, on
the maintainer's approval
([verification](vpay:docs/status/verification/2026-10-21-notchpay-sandbox-run.md)).
Its answers corrected the adapter (see [Notch Pay](/rails/notchpay)); the
webhook step (A4) was not run, so the webhook signature was not measured
that day (A8 measured it on 2026-10-24).
**Part B ran the same day**, on the maintainer's own machine, with a Postgres in
Docker: three payments through vpay itself, read back from Postgres and the
worker's log
([verification](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)).
The runbook's commands were corrected from that run. **B3b ran on 2026-10-22**
from the same machine: the timeout number failed `payer_timeout`, the canceled
number failed `payer_declined` and the Orange number succeeded, each terminal
about 12 s after create
([verification](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md)).
The probe's refund phase (A6) ran the same day, and every `POST /refunds`
answered `403`
([verification](vpay:docs/status/verification/2026-10-22-notchpay-refunds.md)).
**A7 ran on 2026-10-23**, from a cloud session, through the probe and not vpay
([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)):
Notch Pay's side of the two-step split and of the per-network channels was
measured, and an endpoint created at a public capture inbox through the API
received nothing in 21 minutes. **A8 ran on 2026-10-24**, also through the
probe ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)):
an endpoint the maintainer registered in the dashboard received four signed
payment webhooks for two payments, each signed over the raw body, and the
adapter's `verify_callback` answered `Verified` for all four offline. They
name the event under `event`, which vpay could not parse before v0.13.0.
**B4 and A4 have not been run.** It is evidence about Notch Pay's sandbox
only: no production, no live key, no refund, no webhook through a running
vpay, no endpoint registered by vpay, and
through vpay the one-call build only, not the two-step submit or the
per-network channels. The profile configures no signing secret, so the run
also says nothing about vpay's signature check. Part B's runs predate the
signed `/v1` of <Release />; the runbook's Part B now generates vpay's response
keys and an Ed25519 signing key for the merchant, and no run of that version is
on record.
[docs/runbooks/notchpay-sandbox-test.md](vpay:docs/runbooks/notchpay-sandbox-test.md)
· background: [Notch Pay](/rails/notchpay)
