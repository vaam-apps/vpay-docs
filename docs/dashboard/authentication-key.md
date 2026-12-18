---
title: "Dashboard authentication: the console key"
description: The one rule where human_login is not served.
status: partial
sources:
  - docs/flows/dashboard-auth.md
skills:
  - vpay-dashboard
---

# The console key {#the-console-key}

Part of [Dashboard authentication](/dashboard/authentication). Next: [pairing a key](/dashboard/authentication-pairing).

> **No `/dash/v1` request is handled unless it is a COSE_Sign1 message signed by a console key that is registered to an active member of the dashboard's merchant, was paired less than 30 days ago, has not been revoked, is addressed to this deployment, and has not been seen before. Every answer to such a request is a COSE_Sign1 message signed by this deployment.**

That is the whole rule where `human_login` is not served. The private key is generated in the browser with WebCrypto as non-extractable, so it cannot be read back. The transport is the one `/v1` uses ([Signed requests](/api/signed-requests)): the same binding, the same Postgres replay cache, the same coarse `401`.
