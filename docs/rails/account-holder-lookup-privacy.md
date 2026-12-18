---
title: Account-holder lookup privacy
description: A name and nothing else, nothing persisted, masked logs.
status: partial
sources:
  - docs/flows/account-holder-lookup.md
skills:
  - vpay-customers
---

# Account-holder lookup privacy

Part of [Account-holder lookup](/rails/account-holder-lookup). vpay's rules come from issue #47 §3:

1. **A name, and nothing else.** MTN's `basicuserinfo` carries six fields. vpay's wire type has room for only `given_name` and `family_name`, so the rest, and anything MTN adds, is dropped when the bytes are parsed. `AccountHolder` redacts even the name from `Debug`. A conformance case feeds a stub body with eleven personal fields and asserts each is absent from the result and every log line.
2. **Nothing is persisted.** Not the name, the number, or the fact that the question was asked. No repository call or migration is behind the route.
3. **Logs carry a masked number, never a name.** One line per request, such as `+2376••••200`, a fixed number of bullets so the mask does not reveal the length.

More: [what is not built](/rails/account-holder-lookup-not-built).
