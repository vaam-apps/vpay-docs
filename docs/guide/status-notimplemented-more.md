---
title: What a short NotImplemented list means
description: A missing token is the weakest claim, and the refund fee is never filled in.
status: partial
sources:
  - docs/status.md
skills:
  - vpay-docs-status
---

# What a short `NotImplemented` list means

Part of [the declaration](/guide/status-notimplemented).

::: warning A short list is the weakest claim, not the strongest
A missing token only means no function body is missing. It says nothing about whether a written call has ever run. `mtn_momo::refund` left the list on 2026-09-15 because its code was written. **It has never been called.**
:::

One thing is declared but never filled in: the refund `fee`. The column, the wire field and both SDKs' `Refund.fee` exist, but it stays `null`. No rail response carrying a fee has been seen, and an adapter must never invent one.
