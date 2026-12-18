---
title: How startup classifies an error
description: The four leaves vpay-server looks for, in order.
status: built
sources:
  - docs/adr/0011-error-modelling.md

skills:
  - vpay-conventions
---

# How startup classifies an error

Part of [How an error is classified, once](/payments/errors-classified).

At startup, `vpay-server` looks for four leaves in the chain, in order: its own `StartupError` (a required flag missing or unusable), `ConfigError`, `SigningKeyError` (the RS256 key file), then `DbError` last, so a config naming a dead database is still a config problem. The first three exit `78`.
