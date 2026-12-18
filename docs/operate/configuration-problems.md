---
title: "Configuration: what can go wrong"
description: A profile typo, a stale flag, no config hash, and changing a rail under charges.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# What can go wrong {#what-can-go-wrong}

Part of [Configuration](/operate/configuration).

- **A typo in the profile boots cleanly on the baked sandbox file.** A missing overlay is not an error, so `VPAY_PROFILE=prodcution` yields a healthy pod with WireMock rail hosts and placeholder merchant keys. Nothing detects it; check the rendered mount path against `VPAY_PROFILE` before you deploy ([Deployment](/operate/deployment-problems#what-can-go-wrong)).
- **A stale `VPAY_PUBLIC_BASE_URL` is silently ignored.** The flag was removed; the issuer comes from `deployment.public_base_url` in YAML.
- **No replica can tell it booted from a different file.** The config hash that would detect it is not built.
- **Changing a rail's host, currency or payee under in-flight charges.** The flow page classes these as identity-defining (a charge submitted to host A must be polled at host A) while credentials, TTLs and webhook endpoints are safe to change. Nothing described in its Status section enforces this; plan such changes for when no charge is in flight.
