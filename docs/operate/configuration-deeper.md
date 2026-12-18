---
title: "Configuration: go deeper"
description: vpay's own documents on configuration.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0012-rail-configuration-requirements-in-config.md
  - config/application-sandbox.yml
  - config/application-live.yml
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/rfc/0008-payment-method-routing.md
skills:
  - vpay-ops
---

# Go deeper {#go-deeper}

Part of [Configuration](/operate/configuration).

- [docs/flows/configuration.md](vpay:docs/flows/configuration.md): the flow, boot order and every refusal rule
- [ADR-0003: administration is YAML in git](vpay:docs/adr/0003-yaml-configuration.md)
- [ADR-0012: rail configuration requirements in config](vpay:docs/adr/0012-rail-configuration-requirements-in-config.md)
- [config/application.yml](vpay:config/application.yml), [config/application-sandbox.yml](vpay:config/application-sandbox.yml), [config/application-live.yml](vpay:config/application-live.yml), [config/application-notchpay-sandbox.yml](vpay:config/application-notchpay-sandbox.yml): all four read as annotated examples
- [Deployment](/operate/deployment): how the file and its secrets reach a pod
- Skill: [vpay-ops](skill:vpay-ops)
