---
title: What works today
description:
  An honest account of what the vpay release these pages describe can and
  cannot do, area by area, with the MVP conditions and the declared
  unimplemented paths.
status: partial
sources:
  - README.md
  - docs/status.md
  - docs/status/mvp.md
  - docs/status/backend.md
  - docs/status/frontend.md
  - docs/status/infrastructure.md
  - docs/status/mobile-tauri-plugin.md
  - docs/status/providers.md
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
  - docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
  - docs/status/verification/2026-10-24-refund-by-method-type.md
skills:
  - vpay-docs-status
  - vpay
---

# What works today

This page tells you what vpay <Release /> actually does. Most of the other pages on
this site describe how vpay is _designed_ to work. They mark what is built, but
this page is the honest summary. The source of truth is vpay's own
[`docs/status.md`](vpay:docs/status.md), and a build gate reads that file, so it
cannot silently fall behind the code.

::: warning vpay is in live testing, not generally available
vpay is no longer a scaffold: its maintainers are testing it for live use on
some clusters (the owner's statement, 2026-10-21). That statement adds no
evidence to the tables below. At <Release /> no result from those tests is
recorded, so what this page marks unproven is still unproven. Check each
feature's status before you rely on it.
:::

This page continues on [Sandbox evidence and the road to an MVP](/guide/status-evidence).

## Where things stand, area by area

In this table, a <Status s="partial" /> chip means some of the area is real and
the rest is listed on the linked page. On vpay's side, every 🟡 and ⛔ is there
because a test says so, and nothing is marked ✅ unless a test would fail if it
broke.

| Area                                                       | Status                  | Today                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Detail                                                                                                                                                 |
| ---------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Backend**: `/v1`, `/dash/v1`, `/provider`, `/v1/browser` | <Status s="partial" />  | Real routes, real rows and real adapters. Every rail call went to a stub until 2026-09-15, when the MTN push first reached MTN's real sandbox. Since v0.12.0 a confirm may name the payer's network (`mtn_wallet`, `orange_wallet`) and a scored router picks the rail; its formula is provisional, one configured weight per rail. Since <Release /> every `/v1` call and answer is a signed message (a bearer token is accepted beside it where `auth.methods` permits), `/dash/v1` takes a paired console key or a staff session, and an opt-in merchant MCP endpoint serves nine tools as a first slice                                                                                                                                                                                                                                                                                                                                                                                            | [status/backend.md](vpay:docs/status/backend.md)                                                                                                       |
| **Adapter**: `mtn_momo` charge                             | <Status s="partial" />  | Wire calls proven against WireMock. Since 2026-09-15 the charge path is also proven against MTN's real sandbox                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | [status/backend.md](vpay:docs/status/backend.md)                                                                                                       |
| **Adapter**: `mtn_momo` refund                             | <Status s="unproven" /> | The Disbursements `transfer` call is written and WireMock-proven. It has never been called, and no real Disbursements credential exists in the project                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | [status.md](vpay:docs/status.md)                                                                                                                       |
| **Adapter**: `orange_money`                                | <Status s="unproven" /> | Wire calls proven against WireMock. Never called                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | [status/backend.md](vpay:docs/status/backend.md)                                                                                                       |
| **Adapter**: `notchpay`                                    | <Status s="partial" />  | New in v0.9.0, admitted under ADR-0031. Wire calls proven against WireMock. Since 2026-10-21 the charge path is also proven against Notch Pay's real sandbox: six test-mode payments over two days, of which two succeeded, three failed with the mapped code and one short collection was refused. Since v0.11.0 its push is two calls with a commit between them. Since v0.12.0 the payer's network picks the channel (`cm.mtn` or `cm.orange`), a number from the other network is `invalid_payer`, vpay leaves the account's webhook endpoints alone unless configured to register one, and a callback's signature is checked where the Hash Key is configured. vpay has run all of that against WireMock only. `notchpay::refund` is a `NotImplemented` token, no webhook from Notch Pay has reached a running vpay (four reached a dashboard-registered capture endpoint on 2026-10-24 and verified offline), no live key or production call exists, and every boot logs its public-key exposure | [status/providers.md](vpay:docs/status/providers.md)                                                                                                   |
| **Frontend**: checkout page, dashboard, demo shop          | <Status s="partial" />  | Built, and walked by a real browser against a stub rail. Since <Release /> the dashboard application signs a staff member in with a password and an authenticator code (and offers single sign-on where configured) only where vpay serves `human_login`, and lands on an account page. **It reads nothing from `/dash/v1`**: its payments and list pages were deleted and are not rebuilt, and it cannot hold a console key (VP-6b)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Infrastructure**: images, compose, Helm, migrations      | <Status s="partial" />  | Boots in compose and in CI. **No pod run is on record**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | [status/infrastructure.md](vpay:docs/status/infrastructure.md)                                                                                         |
| **Data layer**: sqlx, CrateStack, the schema               | <Status s="partial" />  | `schemas/vpay.cstack` compiles into `vpay-db`, and since v0.15.0 it also generates the dashboard's TypeScript client, which a gate keeps in step. The drift between migrations and models is counted but not closed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | [status/cratestack.md](vpay:docs/status/cratestack.md)                                                                                                 |
| **Merchant SDKs**: `sdks/rust`, `sdks/nodejs`              | <Status s="partial" />  | Parity is machine-checked in both directions. The gaps are dated and each has an owner. Since <Release /> both seal every call, the Node one through the Rust code compiled to WebAssembly, and neither speaks a bearer token. Both can create an intent with a payment-method type; neither can confirm one by type yet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | [status/merchant-sdks.md](vpay:docs/status/merchant-sdks.md), [sdks/parity.md](vpay:docs/sdks/parity.md)                                               |
| **Payer-device plugins**: `sdks/flutter`, `sdks/tauri`     | <Status s="partial" />  | Not merchant SDKs. `just ci` builds and tests neither, apart from the Tauri plugin's TypeScript half. The Tauri plugin (2026-09-22) has driven two checkouts to `succeeded` on an Android emulator and an iOS simulator, against a running vpay whose rail was WireMock. No physical device, and desktop has never run a checkout                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | [status/mobile-flutter-plugin.md](vpay:docs/status/mobile-flutter-plugin.md), [status/mobile-tauri-plugin.md](vpay:docs/status/mobile-tauri-plugin.md) |
| **An MVP**                                                 | <Status s="partial" />  | Two of eight conditions met (see below). It is not an MVP                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | [status/mvp.md](vpay:docs/status/mvp.md)                                                                                                               |

### What "partial" means in practice

A few rows from the area pages show where the limits sit:

- **Refunds.** The five `/v1` refund routes and both SDKs' refund surfaces
  exist. A refund is written as `pending`, and `charge.refunded` is emitted.
  **Nothing settles a `pending` refund**, because there is no refund poll
  ladder, so every refund stays `pending`.
- **Webhooks.** Signing and the two-step outbox are real, and delivered
  signatures have been verified by both SDKs and by `stripe`'s `constructEvent`.
  Every receiver has been a container on the same compose network.
- **The dashboard.** In <Release /> the application can sign a staff member in
  with a password and TOTP, against the local stack, where vpay serves
  `human_login`, and show them an account page. **It no longer shows any
  payment**: the Overview, the payments pages and the four lists were deleted
  when `/dash/v1` became a signed surface, and are not rebuilt. `/dash/v1`
  itself still serves one merchant's records, to a client that signs with a
  paired console key. Single sign-on through an OpenID Connect provider is built
  and no browser has completed it ([staff sign-in](/dashboard/authentication)).
  No deployment of the dashboard is on record. `/dash/v1` has no write routes.
- **The merchant MCP endpoint.** Nine tools over `/v1`'s own code, opt-in per
  deployment and per merchant; 28 routes have no tool, no real MCP client has
  called it, and no pod has run it ([MCP for agents](/api/mcp)).
- **Infrastructure.** The Helm chart renders and is schema-validated, and images
  are built and signed by the release workflow. **Database backups, PITR and
  retention are not implemented**: no backup has ever been taken
  ([ADR-0013](vpay:docs/adr/0013-database-backups-and-retention.md) is only
  _proposed_). Nothing has ever scraped `/metrics`.

## The `NotImplemented` declaration

vpay's second rule is that code which has not been written returns
`ProviderError::NotImplemented("<crate>::<fn>")` instead of faking a success.
`cargo xtask verify-status` scans the shipping code for every such token and
**fails in both directions**. A token that `docs/status.md` does not declare
fails the build, and so does a declared token that no shipping code still
carries.

At <Release /> **two** tokens are declared:

| Token                  | What it means                                                                                                                                                                                                                                                                                                                     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `orange_money::refund` | An Orange refund is an outbound **transfer** back to a payee (RFC-0003 § 5). The repository holds no Orange transfer specification, so writing the call would mean inventing an endpoint in the money path. The rail declares `supports_refunds: true`: the gap is vpay's, not Orange's. `supports_partial_refunds` stays `false` |
| `notchpay::refund`     | Notch Pay documents refunds back to the payer in a guide, but its `POST /refunds` is absent from the specification and carries nothing that makes a replay safe, so a lost answer re-sent would pay twice. It stays a token until Notch Pay confirms a replay-safe refund in writing and its sandbox answers `POST /refunds`      |

::: warning A short list is the weakest claim, not the strongest
A missing token only means that no function body is missing. It says nothing
about whether a written call has ever run. `mtn_momo::refund` left the list on
2026-09-15 because its code was written. **It has never been called.**
:::

There is also something that is declared but never filled in: the refund `fee`.
The column, the wire field and both SDKs' `Refund.fee` exist, but it stays
`null`. No rail response that carries a fee has ever been seen, and an adapter
must never invent one.

## Status in this release

| Part                           | Status                   | Evidence                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------ | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Taking a real payment          | <Status s="not-built" /> | `docs/status.md` records no real payment: no real payer prompted, no money moved                                                                                                                                                                                                                                                                         |
| End to end against stub rails  | <Status s="partial" />   | `just demo` settles six payments on both rails, and `just test-e2e` is green; the demo's recorded transcript predates the signed `/v1`                                                                                                                                                                                                                   |
| The signed `/v1`               | <Status s="partial" />   | Proven against a real router and Postgres, and by both SDKs against the real layer; no real merchant and no sandbox run has used it ([Signed requests](/api/signed-requests))                                                                                                                                                                            |
| MTN sandbox charge             | <Status s="partial" />   | Over seven payments succeeded on 2026-09-15; the first recorded intent is shown above                                                                                                                                                                                                                                                                    |
| Notch Pay sandbox charge       | <Status s="partial" />   | Six test-mode payments on 2026-10-21 and -22: two succeeded, three failed with the mapped code, one read as paid short stayed `pending`                                                                                                                                                                                                                  |
| Routing by payment-method type | <Status s="partial" />   | Built and proven against WireMock and a real Postgres; the score has one provisional component; the SDKs cannot confirm by type; since v0.13.0 a routed charge is refunded under its method type or its rail's code; since v0.14.0 the intent names its charge's type and rail (`payment_method_details`), and the decision record is on no `/v1` object |
| Notch Pay callback signature   | <Status s="partial" />   | Checked through vpay's route on stub deliveries; `Verified`, offline, on four real sandbox webhooks (2026-10-24); none has reached a running vpay                                                                                                                                                                                                        |
| Declared unimplemented paths   | <Status s="partial" />   | Two tokens, `orange_money::refund` and `notchpay::refund`, gate-checked in both directions                                                                                                                                                                                                                                                               |

The full record is in [`docs/status.md`](vpay:docs/status.md). Its history,
verbatim and dated, is in [`docs/status/`](vpay:docs/status/README.md).

## Go deeper

- [docs/status.md](vpay:docs/status.md): the banner, the area table and the
  declaration
- [docs/status/mvp.md](vpay:docs/status/mvp.md): all eight MVP conditions, item
  by item
- [docs/status/backend.md](vpay:docs/status/backend.md),
  [frontend.md](vpay:docs/status/frontend.md) and
  [infrastructure.md](vpay:docs/status/infrastructure.md): row-by-row evidence
- [The 2026-09-15 verification page](vpay:docs/status/verification/2026-09-15.md)
  and [the live-sandbox runbook](vpay:docs/runbooks/live-sandbox-test.md)
- [The 2026-10-21 Notch Pay run](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)
  and [the 2026-10-22 one](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md):
  the six payments, every output, and what was not run
- [The 2026-10-23 probe session](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)
  and [the signature check's verification](vpay:docs/status/verification/2026-10-23-webhook-signatures.md)
- This site's own [parity gate](/about/parity), which keeps these pages tied to
  a vpay release
- Agents updating status should load [vpay-docs-status](skill:vpay-docs-status).
