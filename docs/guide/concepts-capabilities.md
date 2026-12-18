---
title: Capabilities, not provider codes
description: The core reads a rail's declared capabilities, never which rail it is.
status: partial
sources:
  - docs/flows/provider-port.md
skills:
  - vpay-provider-adapters
---

# Capabilities, not provider codes

The core reads a rail's declared capabilities, never which rail it is.

| Capability                 | `mtn_momo` | `orange_money` | `notchpay` |
| -------------------------- | ---------- | -------------- | ---------- |
| `flow`                     | `Push`     | `Redirect`     | `Push`     |
| `supports_refunds`         | `true`     | `true`         | `true`     |
| `supports_partial_refunds` | `true`     | `false`        | `true`     |

These are three of the eleven the port declares, listed on [the provider port](/rails/provider-port-capabilities#branch-on-capabilities-never-on-provider-codes). Code outside an adapter crate that branches on a provider code, as in `if provider == "mtn_momo"`, is a defect. A new rail must pass the one shared conformance suite.

Status: <Status s="partial" /> All three adapters pass the suite against WireMock. `mtn_momo` and `notchpay` have met their sandboxes through vpay. `orange_money` has never been called.
