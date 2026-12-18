---
title: "Token handshake: scopes"
description: How a token's scopes are granted, narrowed and checked.
status: partial
sources:
  - docs/flows/merchant-auth.md
skills:
  - vpay-merchant-api
---

# Scopes

Part of [The token handshake](/api/authentication-handshake).

Two strings: `payments:write` for any method that is not a read, and `payments:read` or `payments:write` for `GET`/`HEAD`. Write implies read; an unknown verb requires write.

- A token request that names no `scope` is granted exactly the client's registered `scopes:`.
- A narrower request keeps its narrower scope. Anything outside the registration is `invalid_scope`.
- A token carrying neither scope is `403 forbidden` on every call.
- A token is held to the registration's **current** YAML `scopes`, as a signer is: a scope removed from the YAML and applied by a restart stops working for tokens minted before it.

A signed call's scopes are its registration's.
