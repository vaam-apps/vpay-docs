---
title: Decisions on signed messages
description: ADRs 0035 and 0036, and what is built.
status: partial
sources:
  - docs/adr/0035-v1-is-a-signed-message-not-a-token.md
  - docs/adr/0036-the-console-is-a-signed-message-under-a-paired-key.md
skills:
  - vpay-conventions
---

# Decisions on signed messages

Part of [Architecture decisions](/guide/decisions).

- [0035](vpay:docs/adr/0035-v1-is-a-signed-message-not-a-token.md) **`/v1` is a signed message, not a token.** Accepted, superseded in part by 0037. Each request is a COSE_Sign1 message under a merchant's Ed25519 key, each answer one under a key the client pins. The replay cache is Postgres. A refusal is one coarse unsigned `401`. "No token fallback" now holds only for a `keypair`-only deployment.
- [0036](vpay:docs/adr/0036-the-console-is-a-signed-message-under-a-paired-key.md) **The console is a signed message under a paired key.** Accepted. Each `/dash/v1` request is signed by a P-256 key the browser generated, paired through `/svc/v1` or an operator's break-glass command, never as an administrator, for exactly 30 days, revoked on the next request. Supersedes 0017 and 0030.

<Status s="partial" /> 0036's server side is proven against a real Postgres. The dashboard application cannot hold or sign with a key (VP-6b), and vaam's pairing side is not built.

Next: [authentication methods](/guide/decisions-auth-methods).
