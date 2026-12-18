---
title: Two credentials, and why
description: Secrets ride in fragments, and a return_token survives the rail's redirect.
status: built
sources:
  - docs/flows/hosted-checkout.md
skills:
  - vpay-checkout
---

# Two credentials, and why

Part of [the hosted page](/checkout/hosted-page). Secrets ride in **URL fragments, never query strings**, on vpay's pages: a fragment is never sent to a server, never logged and never carried across a redirect. The session's `client_secret` lives in the fragment and the page reads it in JavaScript.

A fragment does not survive a rail's redirect, which is exactly what the return page must survive. So a redirect charge gets a separate **`return_token`** (160 bits, in the query string as `t`), which buys a read of the session and a poll of its intent and nothing else. A copy ends up in the rail's logs, so both reads stop at `expires_at` whatever the session's status.

Every vpay-served page also sends `Referrer-Policy: no-referrer`, `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.
