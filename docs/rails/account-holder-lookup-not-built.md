---
title: "Account-holder lookup: rate limit, audit and scope are not built"
description: Three reserved decisions, and what enumeration leaves behind.
status: not-built
sources:
  - docs/flows/account-holder-lookup.md

skills:
  - vpay-customers
---

# Account-holder lookup: rate limit, audit and scope are not built

Part of [Account-holder lookup privacy](/rails/account-holder-lookup-privacy).

4. **Rate limiting: not built.** No limit exists and no default was chosen. The shape, enforcement point and message to an over-limit merchant are the maintainer's.
5. **An audit log and a dedicated scope: not built.** An audit trail is the record rule 2 declines to keep, so choosing is a policy decision. A scope of its own (not `payments:read`) would refuse every existing credential on the day it landed.

::: danger The cost of rules 2 and 4 together
A merchant enumerating the number space leaves **no record in vpay**. That is "nothing is persisted" seen from the other side.
:::
