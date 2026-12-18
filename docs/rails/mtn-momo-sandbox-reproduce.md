---
title: Reproducing the MTN sandbox testing
description: Your own credentials, and the signed transport it has not re-run through.
status: partial
sources:
  - docs/runbooks/live-sandbox-test.md

skills:
  - vpay-mtn-momo
---

# Reproducing the MTN sandbox testing

Part of [The MTN sandbox testing of 2026-09-15](/rails/mtn-momo-sandbox).

To reproduce, follow vpay's [live sandbox runbook](vpay:docs/runbooks/live-sandbox-test.md): your own Collections credentials, Postgres, the server, the worker and the checkout page. Since <Release /> it also needs vpay's two response keys and the merchant's Ed25519 signing key, because `/v1` is signed. The 2026-09-15 run used the bearer token `/v1` took then, and **nothing has re-run the sandbox through the signed transport**.
