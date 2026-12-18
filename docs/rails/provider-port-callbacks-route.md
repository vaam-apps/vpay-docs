---
title: What the callback route answers
description: The same 202 for a known and an unknown reference.
status: partial
sources:
  - docs/flows/reconciler.md

skills:
  - vpay-provider-adapters
---

# What the callback route answers

Part of [Callbacks are hints to the port](/rails/provider-port-callbacks).

The route answers the same `202` for a reference it does not recognise as for one it does, so it is no oracle for "does this charge exist". A body the adapter cannot parse is a `400`; an unknown rail code is a `404`. The route mounts `POST` only, and whether MTN sends `POST` or `PUT` is open (see [MTN MoMo](/rails/mtn-momo)).
