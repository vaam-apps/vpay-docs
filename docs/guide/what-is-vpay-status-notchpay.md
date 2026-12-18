---
title: Notch Pay status in this release
description: What the Notch Pay adapter has shown.
status: partial
sources:
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md

skills:
  - vpay
---

# Notch Pay status in this release

Part of [Status in this release](/guide/what-is-vpay-status).

| Part      | Status                 | Evidence                                                                                                                                                                                                                                                                                                                                         |
| --------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Notch Pay | <Status s="partial" /> | New in v0.9.0. Six test-mode sandbox payments (2026-10-21 and 22): two succeeded, three failed with the mapped code, one read as paid short was never counted. No webhook through vpay (four reached a capture endpoint on 2026-10-24 and verified offline), no refund (`notchpay::refund` is a token; the sandbox answered `403`), no live key. |
