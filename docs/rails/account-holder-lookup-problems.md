---
title: What can go wrong with account-holder lookup
description: A wrong path case could make every lookup look like not found.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md
skills:
  - vpay-customers
---

# What can go wrong with account-holder lookup

Part of [Account-holder lookup](/rails/account-holder-lookup). The most dangerous failure is **silent**. Two details of the MTN call are unverified: the case of the `accountHolderIdType` path segment (vpay sends lower-case `msisdn`; MTN's portal declares upper-case values while its examples use lower-case), and whether MTN answers `404` for an unknown holder at all (it documents only `200`, `401` and `500`). If the path case is wrong, MTN may answer `404` to _every_ lookup, which vpay renders as `name: null` with HTTP `200`. A total misconfiguration would look exactly like "nobody in Cameroon is registered".

It is safe about money: a caller refuses on `Ok(None)` as on an error. But on a first real call, check a number known to be registered before trusting a `not_found`, and alert on a sustained `not_found` rate near 1.0.
