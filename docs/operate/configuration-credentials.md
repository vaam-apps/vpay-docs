---
title: "Configuration: credentials and boot rules"
description: How rail credentials and the ways in are configured, and the rules that refuse to boot a wrong configuration.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0003-yaml-configuration.md
  - docs/adr/0012-rail-configuration-requirements-in-config.md
  - config/application.yml
  - config/application-sandbox.yml
  - config/application-live.yml
  - config/application-notchpay-sandbox.yml
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/rfc/0008-payment-method-routing.md
skills:
  - vpay-ops
---

# Configuration: credentials and boot rules

Part of [Configuration](/operate/configuration).

## Rail credentials

Credentials are written as `${VAR}` placeholders and resolved from the process
environment. This is the `mtn_momo` block from `config/application.yml`, with
its comments removed:

```yaml
providers:
  - code: mtn_momo
    host:
      url: http://wiremock-mtn:8080
      label: mtn-sandbox-wiremock
    display_name:
      en: MTN Mobile Money
      fr: MTN Mobile Money
    currency: EUR
    settings:
      subscription_key_header: Ocp-Apim-Subscription-Key
      target_environment: sandbox
      api_user: ${MTN_API_USER}
      disbursement_api_user: ${MTN_DISBURSEMENT_API_USER}
    credentials:
      subscription_key: ${MTN_SUBSCRIPTION_KEY}
      api_key: ${MTN_API_KEY}
      disbursement_subscription_key: ${MTN_DISBURSEMENT_SUBSCRIPTION_KEY}
      disbursement_api_key: ${MTN_DISBURSEMENT_API_KEY}
```

`settings` are printed in full by the config's `Debug` output; `credentials` are
redacted, which is why anything secret belongs in `credentials`. The base file
references ten variables in total: nine rail variables (`MTN_*` above plus
`ORANGE_MERCHANT_KEY`, `ORANGE_CLIENT_ID`, `ORANGE_CLIENT_SECRET`) and
`MERCHANT_WEBHOOK_SECRET` for webhook signing. Every environment that loads the
file must define all ten — including the server, which never delivers a webhook
but validates the same document.

A rail missing a key its adapter cannot work without refuses to boot, and a
present-but-empty value counts as missing. This table is the one sanctioned
place outside an adapter crate that matches on a rail code — a recorded interim
until the port grows a hook for it
([ADR-0012](vpay:docs/adr/0012-rail-configuration-requirements-in-config.md)):

| Rail           | Required keys                                                                                                                                                                                                                                                                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mtn_momo`     | `settings.target_environment`, `settings.api_user`, `credentials.subscription_key`, `credentials.api_key`                                                                                                                                                                                                                                      |
| `orange_money` | `credentials.merchant_key`, `credentials.client_id`, `credentials.client_secret`                                                                                                                                                                                                                                                               |
| `notchpay`     | `settings.channel` (exactly `cm.mobile`; a charge routed by the payer's network is sent `cm.mtn` or `cm.orange` instead), `credentials.public_key`, `credentials.private_key`, currency `XAF`; the keys' test marker (`test.` or `test_`) must agree with `deployment.livemode`; in livemode only, `settings.accept_public_key_exposure: true` |

The `notchpay` block ships **commented out** in `config/application.yml`.
Because boot checks every configured rail, enabled or not, uncommenting it makes
`NOTCHPAY_PUBLIC_KEY` and `NOTCHPAY_PRIVATE_KEY` mandatory for every deployment
of the file, and every boot then logs the rail's public-key exposure at `WARN`.
Read [Notch Pay](/rails/notchpay#the-production-risk) before you uncomment it.

### Callbacks: registration and signatures

A rail can carry an optional `callbacks:` block, and a rail whose adapter
checks signatures takes a signing secret among its credentials:

```yaml
providers:
  - code: notchpay
    # …
    credentials:
      # …
      callback_signing_secret: ${NOTCHPAY_HASH_KEY} # the endpoint's Hash Key
      # callback_signing_secret_previous: ${NOTCHPAY_HASH_KEY_PREVIOUS} # during a rotation only
    callbacks: # optional
      register: off # or `check` (list, never create) or `ensure` (create vpay's endpoint)
      # verify: off # livemode without a signing secret only
```

**`register`** is read by the worker's `ensure_callbacks` job, at every worker
start and hourly, and by `vpay-server callbacks ensure`, and only for an
**enabled** rail whose adapter keeps its callback URL registered with the
account — today `notchpay` alone. Unset (no block, or `callbacks: {}`), it is
the rail's own default, which its adapter declares: `ensure`, except
`notchpay`, which is `off` since v0.12.0, so vpay asks a Notch Pay account
nothing unless told to ([Notch Pay](/rails/notchpay-callbacks#callbacks)). With `ensure`
vpay lists the account's webhook endpoints and creates its own when it is
missing; it never modifies or deletes one. A misspelt key inside the block is
refused, not ignored. The pass has been proven against a WireMock Notch Pay
only, never against a real account
([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)).

**`credentials.callback_signing_secret`**, and `callback_signing_secret_previous`
while a rotation is in flight, is the secret a rail that signs its callbacks is
checked against; for Notch Pay it is the endpoint's Hash Key
([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)). It is a
credential like any other: livemode demands a `${VAR}`, `Debug` redacts it, and
no message prints it. **`verify`** is `on` by default and is an
acknowledgement, not a switch: a configured secret is checked whatever it says.
`verify: off` is what lets a livemode deployment boot a signing rail with no
secret, and the server warns at every boot that says it. The boot rules are in
the table below. The check itself is proven against stubs, and on 2026-10-24
it verified four real sandbox webhooks offline; none has reached a running
vpay ([Notch Pay](/rails/notchpay-signatures#webhook-signatures)).

### Routing weights

An optional `routing:` block weighs each rail, per payment-method type, for the
router that picks a rail when the payer chose a network
([the provider port](/rails/provider-port),
[RFC-0008](vpay:docs/rfc/0008-payment-method-routing.md)):

```yaml
routing:
  weights:
    - rail: notchpay
      method_type: mtn_wallet # optional; without it the weight is the rail's for every type
      weight: 300 # 0 ..= 1000
```

The most specific entry wins: a rail and a type, then the rail alone, then
`100`. With no block every rail weighs `100`, and the lower rail code breaks a
tie. The weight is the only component of the score today, so the formula is
called `provisional-1`. The estimated fee is the next component, and is not
built; the completion rate is reported for an operator to turn into a weight
here by hand, never scored automatically. A weight is not a switch: `0` ranks a
rail last, never off, and `enabled: false` is how a rail is taken out.

::: warning The Disbursements keys are defined, not real
The three `MTN_DISBURSEMENT_*` variables feed MTN refunds. They are deliberately
_not_ required keys, so an empty value boots and a refund then fails loudly. No
deployment holds a real MTN Disbursements credential; the compose stack's values
are stubs aimed at WireMock. See [MTN MoMo](/rails/mtn-momo).
:::

## Which ways in: `auth:`

New in <Release />, an optional top-level `auth:` block lists the ways a
deployment authenticates
([ADR-0037](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md)):

```yaml
auth:
  methods: [keypair, machine_tokens, hmac_webhooks, human_login]
```

**Absent means all four**, and `config/application.yml` leaves it absent on
purpose, because writing it would turn the file's shipped behaviour off. vaam's
deployment writes `[keypair]` (plus `hmac_webhooks` until sealed webhooks).

| Method           | Permits                                                                           | Its blocks, refused when the method is off                     |
| ---------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `keypair`        | signed `/v1` requests and sealed answers; the console on `/dash/v1` and `/svc/v1` | `merchant_clients[].cose_keys`, `dashboard`, `service_clients` |
| `machine_tokens` | a bearer token on `/v1`, `/v1/oauth/token`, the MCP endpoint                      | `merchant_clients[].jwks`, `grant_types`, `allowed_audiences`  |
| `hmac_webhooks`  | merchant webhooks signed with a shared secret                                     | `merchant_clients[].webhooks`                                  |
| `human_login`    | staff password, TOTP and single sign-on on `/dash/v1`                             | `staff_auth` and `dashboard_client`, **both or neither**       |

**Permitted is not served.** A method runs only where its blocks are written:
the default permits `human_login`, and serves it only where both `staff_auth`
and `dashboard_client` are present. `GET /.well-known/vpay-auth` answers which
methods a deployment permits and serves. Every mode logs the resolved methods at
boot. What `/v1` then accepts is on [Authentication](/api/authentication).

### The console: `dashboard:` and `service_clients:`

The management console is **off** in `config/application.yml`: with no
`dashboard:` block, `/dash/v1` and `/svc/v1` are not mounted. To turn it on, an
overlay adds:

```yaml
dashboard:
  merchant_id: acme-cameroon # the ONE tenant /dash/v1 reads; must be registered

service_clients: # the services that may call /svc/v1
  - client_id: vaam
    capabilities: [console_pairing]
    cose_keys:
      - public_key: ${VAAM_SERVICE_COSE_KEY} # Ed25519, unpadded base64url
        label: vaam-2026-10
```

A capability is granted here and nowhere else. With no `service_clients` entry
no service can pair a console key, and the only way in is
`vpay-server staff pair-key`, run by an operator. A key may not appear in both
`service_clients` and `merchant_clients`. The `live` and `notchpay-sandbox`
overlays name a `dashboard.merchant_id`; the base file and the `sandbox`
overlay do not, and none of the four writes a `service_clients` entry. The staff sign-in's own blocks, `staff_auth` and `dashboard_client`, are
described on [Dashboard authentication](/dashboard/authentication).

::: warning Upgrading a v0.15.0 configuration
`dashboard_client` used to be in the base file and is not any more. If your
overlay relied on it for the dashboard, you now need `dashboard:` for the
console, and **both** `dashboard_client` and `staff_auth` for a staff sign-in:
one without the other is refused at boot. A `[keypair]`-only deployment must
also delete the OAuth half (`jwks`, `grant_types`, `allowed_audiences`) of its
merchant registrations, which are refused as dormant. The upgrade's database
half is on [Dashboard authentication](/dashboard/authentication#upgrading-from-v0-15-0).
:::

## Rules that refuse to boot

A selection of what boot refuses, most of it in `Config::validate_all` and the
rest at boot against the linked adapters. Each is exit `78`:

| Rule                                                                                                                                                       | Why                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every merchant registration has a unique `merchant_id`                                                                                                     | It is the `/v1` tenancy boundary, and no foreign key backs it                                                                                                                |
| Currency exponents match the canonical table                                                                                                               | A 100x amount bug is otherwise silent ([Money](/payments/money))                                                                                                             |
| `livemode` ⇒ every host is `https://`                                                                                                                      |                                                                                                                                                                              |
| `livemode` ⇒ no host labelled `wiremock`, `stub`, `mock` or `localhost`                                                                                    | What makes "the code cannot tell a stub from a real rail" safe                                                                                                               |
| `livemode` ⇒ secrets are written as `${VAR}`, never literals                                                                                               | Checked against the file's _text_, before resolution                                                                                                                         |
| `checkout.public_base_url` is a well-formed origin, `https://` under `livemode`                                                                            | Every payer link is built on it                                                                                                                                              |
| `checkout_origins` entries are canonical origins, no duplicates across merchants                                                                           | They become `frame-ancestors`; a non-canonical spelling would be dropped silently                                                                                            |
| `--worker-concurrency` ≤ 5 (worker only)                                                                                                                   | Half the 10-connection pool; see [Crash safety](/payments/crash-safety)                                                                                                      |
| No `callbacks:` block on a rail told its callback URL on every submit (`mtn_momo`, `orange_money`)                                                         | The block would do nothing there, and a setting that does nothing is one somebody believes in                                                                                |
| A linked adapter that registers its callback URL must declare that it calls back                                                                           | A registered endpoint that is never called is incoherent; refused at boot, exit 78                                                                                           |
| A linked adapter that checks callbacks must declare that it calls back                                                                                     | A check on a rail that never calls back would demand a secret nothing reads                                                                                                  |
| `livemode` and a rail that checks signatures ⇒ `callback_signing_secret`, or `callbacks.verify: off`                                                       | Otherwise its callbacks would go unchecked in production; outside livemode it is a `WARN`                                                                                    |
| No signing setting on a rail that checks none, and never `verify: off` beside a secret                                                                     | A setting that does nothing is one somebody believes in                                                                                                                      |
| No signing secret with surrounding whitespace, and no previous secret without a current one                                                                | A trailing newline would become part of the key, and every genuine callback would be refused                                                                                 |
| `routing.weights`: a configured rail, a known method type, a weight up to 1000, no duplicates                                                              | Each a named error in `validate_all`                                                                                                                                         |
| `routing.weights`: a type the rail's adapter serves; every enabled rail serves at least one type                                                           | Checked at boot against the linked adapter                                                                                                                                   |
| `merchant_clients[].cose_keys`: each an Ed25519 public key in unpadded base64url, any label 1–64 characters, no key registered twice in the file           | Since v0.15.0. They are what authenticates a signed `/v1` call since <Release />                                                                                             |
| Every merchant registration has `cose_keys` or a `jwks`; `jwks`, `grant_types` and `allowed_audiences` only together                                       | A registration nobody can authenticate as, or a dormant OAuth half, is refused                                                                                               |
| `auth.methods`: not empty or null, known names, no duplicates, at least one way into `/v1`, a block only with its method, `mcp` only with `machine_tokens` | Each its own `ConfigError` and fixture. A dormant block is how an operator comes to believe a door is shut                                                                   |
| No `auth` key below the top level, and no near miss such as `auth_methods:`, a bare `methods:` or `Auth:`                                                  | Fixed in <Release />: an `auth` key at any depth, under `deployment:`, `checkout:` or a merchant entry, was otherwise dropped in silence (`MisplacedAuthKey`, `NearMissKey`) |
| `dashboard.merchant_id` names a registered merchant, and the same one as `dashboard_client.merchant_id` when both are written                              | Otherwise the console reads an empty tenant that looks like a merchant with no payments                                                                                      |

`livemode` is a single boolean under `deployment:`. Every file in the repository
sets it `false`, so none of them exercises the livemode rules outside tests.
