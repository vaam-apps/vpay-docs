---
title: Routing by the payer network
description: An intent may name mtn_wallet or orange_wallet and vpay picks the rail.
status: partial
sources:
  - docs/api/README.md

skills:
  - vpay
---

# Routing by the payer network

Part of [two rails](/guide/what-is-vpay-rails).

Since v0.12.0 a merchant need not pick the rail. An intent may name the payer's network, `mtn_wallet` or `orange_wallet`, and vpay ranks the enabled rails serving it and charges the first. Orange's network has two rails with different journeys, `orange_money` (redirect) and Notch Pay (push). Which column applies is decided by the rail the ranking picks, so a server confirming one must pin a rail to know which fields to send. Since v0.14.0 the intent names the rail picked as `payment_method_details`. The formula is provisional: one operator-configured weight per rail ([Merchant API](vpay:docs/api/README.md)).
