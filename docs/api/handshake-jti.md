---
title: "Token handshake: how a spent jti is kept"
description: Why a spent jti outlives its exp by five minutes (ADR-0028).
status: built
sources:
  - docs/adr/0028-a-spent-jti-outlives-the-validators-leeway.md
skills:
  - vpay-merchant-api
---

# How a spent `jti` is kept

Part of [The client assertion](/api/handshake-assertion).

Spent `jti`s do not pile up: the worker's hourly `sweep_expired` job deletes the expired ones.

Since vpay 0.6.0 it keeps each spent `jti` for **five minutes past its `exp`**, measured on the database's clock ([ADR-0028](vpay:docs/adr/0028-a-spent-jti-outlives-the-validators-leeway.md)).

Before that, a sweep landing inside the leeway could delete a spent `jti` while its assertion still verified. A captured assertion could then be replayed once for a second access token.

## What guards it now

- A test runs the real sweep between the first use and a replay.
- Another test fails CI if a dependency bump widens the leeway past the five minutes.
- What nothing checks is a database clock running more than about four minutes ahead of an API replica's.
