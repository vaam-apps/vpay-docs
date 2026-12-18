---
title: "Webhooks: the egress guard"
description: How the worker refuses a non-public endpoint address, and how that differs from boot-time URL checks.
status: partial
sources:
  - docs/flows/webhooks/endpoints-and-egress.md
skills:
  - vpay-webhooks
---

# The egress guard

Part of [Webhooks](/api/webhooks).

Before each attempt, `vpay_worker::ssrf` resolves the endpoint's host once. It refuses the delivery if **any** returned address is loopback, private, link-local, CGNAT or otherwise non-public. It pins the connection to the addresses it checked so the name cannot be re-resolved.

A refused address is a permanent failure on the first attempt, recorded by address _class_ only. A host that merely fails to resolve is an ordinary failed attempt and walks the ladder.

The sandbox profile turns classification off with `webhooks.allow_private_targets`, which is refused at boot in livemode.

## Boot-time URL checks

Boot-time URL checks are something else. In livemode they require `https` and refuse hosts containing `wiremock`, `stub`, `mock` or `localhost`. They never inspect the address, and are not SSRF protection.
