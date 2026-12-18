---
title: "Configuration: required keys per rail"
description: The keys a rail cannot boot without.
status: partial
sources:
  - docs/adr/0012-rail-configuration-requirements-in-config.md
skills:
  - vpay-ops
---

# Required keys per rail

Part of [Rail credentials](/operate/configuration-rail-credentials). A rail missing a key its adapter needs refuses to boot, and an empty value counts as missing. This list is the one sanctioned place outside an adapter crate that matches on a rail code, an interim until the port grows a hook for it ([ADR-0012](vpay:docs/adr/0012-rail-configuration-requirements-in-config.md)).

- **`mtn_momo`**: `settings.target_environment`, `settings.api_user`, `credentials.subscription_key`, `credentials.api_key`.
- **`orange_money`**: `credentials.merchant_key`, `credentials.client_id`, `credentials.client_secret`.
- **`notchpay`**: `settings.channel` (exactly `cm.mobile`; a charge routed by the payer's network is sent `cm.mtn` or `cm.orange` instead), `credentials.public_key`, `credentials.private_key`, currency `XAF`. The keys' test marker (`test.` or `test_`) must agree with `deployment.livemode`; in livemode only, `settings.accept_public_key_exposure: true`.

The `notchpay` block ships **commented out** in `config/application.yml`. Boot checks every configured rail, enabled or not, so uncommenting it makes `NOTCHPAY_PUBLIC_KEY` and `NOTCHPAY_PRIVATE_KEY` mandatory for every deployment of the file, and every boot logs the rail's public-key exposure at `WARN`. Read [Notch Pay](/rails/notchpay-risk) before you uncomment it.
