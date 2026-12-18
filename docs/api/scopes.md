---
title: "Merchant API: scopes"
description: The two scopes on /v1 and what a missing scope answers.
status: built
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
---

# Scopes

Part of [Merchant API](/api/).

Two scopes exist:

- `payments:write` for any method that is not a read.
- `payments:read` or `payments:write` for `GET` and `HEAD`.

A signed call's scopes are its registration's.

A valid credential with neither scope is a `403 forbidden`, not a `401`. The credential is fine; it just authorises nothing.

A verified request to a path with no route is `404 unknown_route`.
