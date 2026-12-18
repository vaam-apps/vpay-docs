---
title: "Staff sign-in: refusals and rate limits"
description: One answer for every refusal, and the budgets in Postgres.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
skills:
  - vpay-dashboard
---

# Every refusal is one answer {#every-refusal-is-one-answer}

Part of [Staff sign-in](/dashboard/authentication-staff). No such address, wrong password, disabled account, wrong or replayed code, expired, idle or forged session, a session at the wrong stage: one `401`, one sentence. The step that refused goes to the log, never the body. An address with no account still costs one argon2id verification, so the answers match in **timing** as well as shape.

## Rate limits {#rate-limits}

Counted in Postgres, so every replica spends from one budget: ten sign-in attempts per five minutes per email **and** per source address, with every wrong TOTP code spending from the same budget, and five current-password attempts per session. An attempt over budget is refused before any argon2id work. The source address is the transport peer unless `staff_auth.trusted_proxies` names the proxies whose `X-Forwarded-For` is believed; empty, the default, means one per-address budget per proxy, which behind a reverse proxy is the whole deployment's.
