---
title: Which HTTP method MTN sends the callback with
description: MTN's pages disagree on POST and PUT, and vpay mounts POST only.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md

skills:
  - vpay-mtn-momo
---

# Which HTTP method MTN sends the callback with

Part of [The MTN callback](/rails/mtn-momo-callback).

::: warning Which HTTP method MTN sends the callback with is open
MTN's pages disagree. Its callback page says the callback "will be a POST request" and also tells partners to allow both `PUT` and `POST` on the listener host. Its "API Methods" section says `PUT` is what the Open API uses to send callbacks. vpay's route mounts **`POST` only**, so a `PUT` meets the same bare `405` a `GET` does (a test pins the `GET`; none sends a `PUT`). If MTN sends `PUT`, every MTN callback is refused and, sent once, lost. Nothing was changed: no MTN callback has reached vpay, and vpay's flow doc lists it as the first "to confirm with MTN" item. [Issue #330](https://github.com/vaam-apps/vpay/issues/330), filed 2026-10-22, is the human test that would settle it: three sandbox payments whose callbacks land on a request inspector, recording each one's method and body and whether a refused one is resent. Anyone with a Collections sandbox key can run it; nobody has.
:::
