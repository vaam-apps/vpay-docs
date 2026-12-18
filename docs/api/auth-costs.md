---
title: "Authentication: what no sk_live keys cost"
description: What having no Stripe-shaped bearer keys costs, and how access is revoked.
status: built
sources:
  - docs/adr/0010-merchant-auth-private-key-jwt.md
  - docs/flows/merchant-auth.md
skills:
  - vpay-merchant-api
---

# What no `sk_live_` keys cost

Part of [Why no sk_live keys](/api/auth-no-keys).

- Onboarding is a pull request, not a self-serve flow: the merchant generates their own keys, sends the public halves, and they land in YAML and are deployed.
- Configuration loads once at boot, so a rolling deploy has a window where one pod knows a new merchant and another does not.
- An official Stripe SDK needs a seam to reach vpay, which vpay ships: see [Stripe SDK compatibility](/api/stripe-compat).

## Revocation

Revocation without a deploy is the `disabled_clients` table. An operator flips a client to disabled and it takes effect on the next request, for a signed caller and a token caller alike. The table only ever subtracts access; YAML stays authoritative for who exists and what their keys are.
