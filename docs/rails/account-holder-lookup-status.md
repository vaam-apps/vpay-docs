---
title: Account-holder lookup status in this release
description: Route and adapter are unproven against a real rail.
status: unproven
sources:
  - docs/flows/account-holder-lookup.md
skills:
  - vpay-customers
  - vpay-mtn-momo
---

# Account-holder lookup status in this release

Part of [Account-holder lookup](/rails/account-holder-lookup). Record: [the flow § Status](vpay:docs/flows/account-holder-lookup.md#status), with every test named. See also [Adapter: MTN MoMo § the account-holder call](vpay:docs/flows/adapter-mtn-momo.md#the-account-holder-call).

- **`GET /v1/account_holders`.** <Status s="unproven" /> Six integration cases over a socket against a WireMock MTN.
- **MTN `account_holder_name`.** <Status s="unproven" /> Five conformance cases against WireMock. Never called against MTN's real sandbox: the 2026-09-15 tests settled over seven payments and never called `basicuserinfo`.
- **Name-only projection, masked logs.** <Status s="built" /> Asserted against captured `tracing` output.
- **Refund path as a second caller.** <Status s="unproven" /> Same function; WireMock only.
- **Orange lookup.** <Status s="not-built" /> `false`; Orange's route unconfirmed.
- **Rate limit, audit log, dedicated scope.** <Status s="not-built" /> Reserved for the maintainer.
- **SDK `retrieve` methods.** <Status s="unproven" /> Tested against HTTP stubs only.
