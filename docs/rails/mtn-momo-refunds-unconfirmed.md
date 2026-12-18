---
title: What a first real Disbursements call would confirm
description: Five assumptions about MTN's Disbursements product that nobody has tested.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md

skills:
  - vpay-mtn-momo
---

# What a first real Disbursements call would confirm

Part of [MTN refunds via Disbursements](/rails/mtn-momo-operations).

What a first real call would confirm: the token mint wants the same JSON grant; the path is `/disbursement/v1_0/transfer` and the member is `payee`; a `202` is empty and carries no fee; `409` is the duplicate answer here too; and whether MTN issues one API user across both products. MTN's portal publishes no OpenAPI schema for Disbursements, so the adapter reuses the Collections failure table.
