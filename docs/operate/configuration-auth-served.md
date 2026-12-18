---
title: "Configuration: permitted is not served"
description: A method runs only where its blocks are written.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-ops
---

# Permitted is not served

Part of [Which ways in](/operate/configuration-auth). **Permitted is not served.** A method runs only where its blocks are written: the default permits `human_login`, and serves it only where both `staff_auth` and `dashboard_client` are present. `GET /.well-known/vpay-auth` answers which methods a deployment permits and serves. Every mode logs the resolved methods at boot. What `/v1` then accepts is on [Authentication](/api/authentication).
