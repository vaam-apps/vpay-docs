---
title: "Notch Pay: configuration and callbacks"
description: How the Notch Pay rail is configured, how its callbacks and webhook signatures are checked, and why refunds are not built.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-23-two-step-submit.md
  - docs/status/verification/2026-10-23-needs-reconciliation.md
  - docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
  - docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/providers.md
  - docs/reference/vpay-notchpay.md
  - docs/runbooks/notchpay-sandbox-test.md
  - config/application-notchpay-sandbox.yml
skills:
  - vpay-notchpay
  - vpay-provider-adapters
---

# Notch Pay: configuration and callbacks

Part of [Notch Pay](/rails/notchpay).

## Configuration

```yaml
providers:
  - code: notchpay
    host:
      url: https://api.notchpay.co # one host for sandbox and production
      label: notchpay
    currency: XAF # the only one allowed
    settings:
      channel: cm.mobile # the only value this setting takes; a charge routed by method type is sent cm.mtn or cm.orange
      description: Payment # optional; the one free-text field Notch Pay receives
      accept_public_key_exposure: true # livemode refuses to boot without it
    credentials:
      public_key: ${NOTCHPAY_PUBLIC_KEY}
      private_key: ${NOTCHPAY_PRIVATE_KEY}
      callback_signing_secret: ${NOTCHPAY_HASH_KEY} # the endpoint's Hash Key
      # callback_signing_secret_previous: ${NOTCHPAY_HASH_KEY_PREVIOUS} # during a rotation only
    callbacks: # optional; absent (or `{}`) means `register: off` and `verify: on` on this rail
      register: off # or `check` (list, never create) or `ensure` (create vpay's endpoint)
      # verify: off # livemode without a Hash Key only: accept unverified webhooks
```

Boot refuses a block that lacks either key, names a channel other than
`cm.mobile` or a currency other than `XAF`. `cm.mtn` and `cm.orange` are chosen
per charge from the payer's network, never configured: set for a whole
deployment, either would fail every payer on the other network. Because Notch
Pay serves sandbox and production from one host, **the livemode rule is on the
keys**: in livemode a key containing `test.` or `test_` refuses to boot, and
outside livemode a key with neither does. The real test-mode keys carry
`test.`, which vpay measured and corrected for in v0.9.0. The error names the
key and never prints it.

The signing secret has boot rules of its own
([webhook signatures](#webhook-signatures)):

- **In livemode, a `callback_signing_secret` or `callbacks.verify: off`.**
  Outside livemode, a rail with no secret boots with a `WARN`; `verify: off`
  without a secret boots with one in either mode, at every boot.
- **Never both.** A configured secret is checked whatever `verify` says, so
  `off` beside one is refused.
- **No surrounding whitespace**, such as a trailing newline from the file the
  Secret came from, and **no previous secret without a current one**. Every
  boot logs a `WARN` while `callback_signing_secret_previous` is set.

Each refusal exits `78` and names the rule, never the secret.

The keys are the merchant's own Notch Pay account's. Provider credentials are
configured once per rail, so every merchant on a deployment collects into that
one account. Since the maintainer's decision of 2026-10-22 the rule is one
deployment per **legal entity**, not per merchant: projects of one company may
share a deployment, and a merchant that is another company, a subsidiary
included, needs its own
([RFC-0009](vpay:docs/rfc/0009-provider-accounts-per-merchant.md), revised, a
draft). Its phase A, which would make vpay refuse a second company at boot, is
not built, so nothing in code checks this yet. Whether Notch Pay lets a company
hold an account at all is an open question (RFC-0012 § 10 item 10).

## Callbacks

Notch Pay is not told a callback URL on each payment, so the account must hold
a webhook endpoint at `{public_base_url}/provider/notchpay/callback`.

**Since v0.12.0, vpay asks a Notch Pay account nothing unless told to.** With
`callbacks.register` unset, or `callbacks: {}`, the rail is `off`: its adapter
declares that default (`ProviderAdapter::default_callback_registration`), the
worker logs one `info` line saying so at start, and no pass lists or creates
anything on the account. The operator who wants callbacks registers vpay's URL
in Notch Pay's dashboard for the five payment events. That route delivers: on
2026-10-24 an endpoint the maintainer registered there, at a capture inbox
rather than vpay, received four signed payment webhooks for two sandbox
payments ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)).
Nothing has been delivered to a running vpay by either route.

The maintainer chose this default after the sandbox run of 2026-10-23
([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)).
The probe created an endpoint through `POST /webhooks`, the call vpay's own
registration makes, at a public URL that could receive. Notch Pay listed it
with `"url": null`, nothing reached the URL in 21 minutes, and `GET`, `PUT` and
`DELETE /webhooks/{id}` all answered `404`, so the endpoint could not be read,
repaired or removed through the API. Four payments processed after it existed
stayed `processing` for 3 to 55 minutes, where eleven before it settled in
about 5 seconds. That is a correlation, not a shown cause, and one more reason
not to write to a merchant's account unasked. Two things were corrected on
2026-10-24: the listing shows `"url": null` for the dashboard endpoint that
delivers too, so the null is how the API lists every endpoint, not proof the
URL was dropped; and with the API-created endpoint deleted in the dashboard,
two payments were final within about 5 seconds, consistent with it having
caused the stall and still a correlation.

An explicit `register:` always wins
([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)):

- **`ensure`**: the worker's `ensure_callbacks` job keeps an endpoint there, at
  every worker start and hourly, and `vpay-server callbacks ensure` runs the
  same pass by hand. A pass lists every endpoint, recognises vpay's by its
  description (the sandbox answers `"url": null` for every endpoint), creates
  one only when none exists, and never modifies or deletes anything. On the
  sandbox's evidence, the endpoint it creates delivers nothing.
- **`check`**: the pass only lists and reports. A hand-registered endpoint
  must then carry vpay's description, or the pass cannot see it.
- **`off`**: the pass skips the rail and counts nothing, so the alert
  `VpayCallbackEndpointUnconfirmed` cannot fire for it
  ([runbooks](/operate/runbooks-incidents#callback-endpoints)), and
  `vpay-server callbacks ensure` prints `notchpay off off -`.

The sandbox profile, `config/application-notchpay-sandbox.yml`, sets
`register: check`, so a worker started for the sandbox runbook lists and never
creates; registering is a step of its own, B4, which has not been run. **vpay's
registration is proven against a WireMock Notch Pay and a real Postgres,
including that an unset `register` sends nothing to the account, and has never
run against a real Notch Pay account.**

The endpoint is optional for correctness: in every sandbox run the worker's
authenticated read settled the payment, and no webhook reached vpay. Notch
Pay's own reference asks a receiver for a `200` so that it does not retry, and
vpay answers `202`; whether Notch Pay counts that as delivered is an open
question. Saving an endpoint in the dashboard also sends it an unsigned
`verification.test` ping, which is not a payment event: vpay answers it
`400`, and whether Notch Pay needs a `2xx` there to keep the endpoint is not
known.

## Webhook signatures

Notch Pay signs each webhook in `x-notch-signature`. Since v0.12.0
([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)) vpay checks it:
the callback route hands the adapter the headers and the **raw body**
(`verify_callback`), and the adapter accepts the header when it is the hex
HMAC-SHA256 of that body under `credentials.callback_signing_secret` or, during
a rotation, `credentials.callback_signing_secret_previous`, compared in
constant time. The secret is the endpoint's **Hash Key**, copied from Notch
Pay's dashboard. Registering an endpoint does not supply it: Notch Pay's create
answer returned none in the sandbox.

| The webhook                                           | Verdict            | The charge's poll                       |
| ----------------------------------------------------- | ------------------ | --------------------------------------- |
| signed under the configured secret                    | `Verified`         | pulled forward                          |
| signed under the previous secret, during a rotation   | `VerifiedPrevious` | pulled forward                          |
| no header, a non-ASCII one, or one matching no secret | `Invalid`          | **left where it was**, logged at `WARN` |
| any, with no secret configured                        | `NoSecret`         | pulled forward                          |

Every answer is the same `202`, as for a reference no charge holds: a different
one would tell a caller the charge exists. Each verdict is counted on
`vpay_provider_callbacks_total{provider="notchpay",verdict}`; a
`verified_previous` count says the previous secret is still in use, so it is
how an operator knows a rotation can end. A steady `invalid` with no `verified` beside it usually means
the Hash Key was rotated in the dashboard and not in the Secret. No header
value, body byte or secret is logged. A webhook that passes is still only a
hint: the authenticated read is what moves money.

**Verified offline against four real deliveries, never through a running
vpay** ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)).
On 2026-10-24 a capture endpoint registered in Notch Pay's dashboard recorded
four signed payment webhooks. Each `x-notch-signature` is 64 lower-case hex
characters, the HMAC-SHA256 of the **raw body** under the Hash Key: it matched
on all four, and an HMAC over a `JSON.stringify` of the parsed body matched
none, because Notch Pay escapes `/` as `\/` and a re-serialisation writes a
bare `/`. So the Node example in Notch Pay's guide, which signs
`JSON.stringify(req.body)`, would refuse genuine webhooks; vpay's check, over
the bytes the route received, does not. Handed the recorded bodies and
headers, the adapter's `verify_callback` answered `Verified` for all four
under the real Hash Key and `Invalid` under the test suite's secret. None of
them went through a running vpay's route. The signature carries no
timestamp, so a captured genuine webhook verifies again; all it can do is
pull that charge's poll forward.

**Before v0.13.0, vpay could not read a real Notch Pay webhook.** The
deliveries name the event under `event`
(`{ "id": "whc_test.…", "event": "payment.complete", "data": {…} }`), not the
documented `type`, and the adapter read `type` only, so it refused all four as
`Malformed` and the route would have answered each `400`. Since v0.13.0 it
reads `event` first, then `type`; tests built from the delivered bodies prove
it. No money depended on it, because the poll ladder settles every charge
without a callback, but **an operator registering a dashboard endpoint should
run v0.13.0 or later**.

## Refunds: `NotImplemented`

Notch Pay's refunds guide documents full and partial refunds back to the
origin, so the adapter declares `supports_refunds: true`,
`supports_partial_refunds: true` and `refund_destination: Origin`. But the
guide's `POST /refunds` is absent from the specification and carries nothing
that would make a replay safe, so a lost answer re-sent would pay twice.
`refund` therefore returns the declared token
`NotImplemented("notchpay::refund")` until Notch Pay confirms a replay-safe
refund in writing. Account-holder lookup is `Unsupported`.

On 2026-10-22 the probe asked the sandbox. `POST /refunds` answered `403`
"Forbidden", with no message, to all four requests against a `complete`
payment, and refunded nothing
([verification](vpay:docs/status/verification/2026-10-22-notchpay-refunds.md)).
Whether that is an IP allowlist or refunds not being enabled for the account is
not known, and replay safety is still unmeasured. The probe did not ask again
on 2026-10-23: the payment it meant to refund stayed `processing`.
