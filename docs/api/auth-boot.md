---
title: "Authentication: what boot refuses"
description: The auth.methods and merchant-registration files that vpay refuses at boot.
status: built
sources:
  - docs/flows/merchant-auth.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-merchant-api
---

# What boot refuses

Part of [Which ways in a deployment has](/api/auth-methods).

Boot refuses a file in which nothing could authenticate `/v1`. It also refuses dormant configuration:

- a `jwks`, `grant_types` or `allowed_audiences` while `machine_tokens` is off;
- `cose_keys` while `keypair` is off.

A `[keypair]` deployment therefore has to delete the OAuth half of its merchant registrations.

An `auth` key written anywhere but the top level, such as under `deployment:` or a merchant entry, is refused too (`MisplacedAuthKey`), and so are near misses like `auth_methods:`.

## Every merchant needs a credential

A registration with neither `cose_keys` nor `jwks` is refused.

`jwks`, `grant_types` and `allowed_audiences` are required together, and only for a merchant that has a `jwks` while `machine_tokens` is permitted. A merchant with `cose_keys` alone boots under the default and simply cannot use a token.
