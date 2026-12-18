---
title: "Dashboard: the boundary"
description: A /dash/v1 request reads exactly one tenant's rows.
status: partial
sources:
  - docs/flows/dashboard.md
  - docs/adr/0022-surface-isolation-and-independent-scaling.md
skills:
  - vpay-dashboard
---

# The boundary {#the-boundary}

Part of [The staff dashboard](/dashboard/). Next: [between a request and a row](/dashboard/boundary-chain).

> A `/dash/v1` request reads exactly one tenant's rows: the one `dashboard.merchant_id` names, fixed in YAML and checked at boot, unless the key or session behind it belongs to an administrator, who may name another registered merchant.

The tenant does **not** come from anything the request says. For a non-administrator the `?merchant_id=` parameter is not even parsed. A deployment whose staff must see two merchants needs two deployments; the field does not become a list. A `dashboard.merchant_id` no merchant registers is a boot refusal, because the alternative is an empty table that looks exactly like a merchant with no payments. A deployment with neither `dashboard:` nor the `human_login` blocks mounts no `/dash/v1` at all.
