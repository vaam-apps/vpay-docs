---
title: "Configuration: the checkout page reads its own files"
description: branding.yaml and config.yaml, with the opposite policy.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# The checkout page reads its own files {#the-checkout-page-reads-its-own-files}

Part of [Configuration](/operate/configuration). `frontends/apps/checkout`, the container serving the payment page, does not read `application.yml`. It reads `branding.yaml` and `config.yaml` (defaults under `/etc/vpay/checkout/`, examples in `config/checkout/`) with the opposite policy: a bad value costs that one key and a `WARN`, and the page still renders. Nothing reconciles its copy of `checkout.public_base_url` with the server's. **The Helm chart templates no ConfigMap for either file**, so a Kubernetes deployment has no supported way to supply them yet. See [Hosted checkout](/checkout/hosted).
