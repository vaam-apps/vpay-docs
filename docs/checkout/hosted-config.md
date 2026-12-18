---
title: Configuring the hosted page
description: branding.yaml and config.yaml, read once at container start.
status: partial
sources:
  - docs/flows/hosted-checkout/runtime-configuration.md
skills:
  - vpay-checkout
---

# Configuring the page

Part of [Hosted and embedded checkout](/checkout/hosted). One image serves every operator. Two YAML files are read once at container start, never at build time:

- **`branding.yaml`**: default `/etc/vpay/checkout/branding.yaml`, override `VPAY_CHECKOUT_BRANDING_FILE`.
- **`config.yaml`**: default `/etc/vpay/checkout/config.yaml`, override `VPAY_CHECKOUT_CONFIG_FILE`.

```yaml
# config.yaml
checkout:
  public_base_url: https://checkout.example
  allowed_methods: [mtn_momo, orange_money]
  features:
    page_memory: true
```

`display_name` in `branding.yaml` is the **operator's** name and never stands in for the merchant's. `allowed_methods` can only narrow what the intent offers, and an empty list is ignored with a warning rather than refusing every payment. A missing or bad file costs only the affected key and logs one `WARN`.

With `page_memory` on, a payer may opt in to the page remembering their number and last rail **on their own device** (IndexedDB, 90 days). There is no PIN store, deliberately: neither rail takes a PIN through vpay's API, so a PIN field would go nowhere, and on a payment page it would look like phishing.

On the API side the operator sets `checkout.public_base_url` and each merchant's `publishable_keys`, `display_name` and (embedded) `checkout_origins`; the runbook has the YAML. See [Configuration](/operate/configuration).
