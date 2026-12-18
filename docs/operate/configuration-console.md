---
title: "Configuration: the console"
description: "dashboard: and service_clients:, and who may pair a key."
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# The console: `dashboard:` and `service_clients:` {#the-console-dashboard-and-service-clients}

Part of [Configuration: credentials and boot rules](/operate/configuration-credentials). The management console is **off** in `config/application.yml`: with no `dashboard:` block, `/dash/v1` and `/svc/v1` are not mounted. To turn it on, an overlay adds:

```yaml
dashboard:
  merchant_id: acme-cameroon # the ONE tenant /dash/v1 reads; must be registered

service_clients: # the services that may call /svc/v1
  - client_id: vaam
    capabilities: [console_pairing]
    cose_keys:
      - public_key: ${VAAM_SERVICE_COSE_KEY} # Ed25519, unpadded base64url
        label: vaam-2026-10
```

A capability is granted here and nowhere else. With no `service_clients` entry no service can pair a console key, and the only way in is `vpay-server staff pair-key`, run by an operator. A key may not appear in both `service_clients` and `merchant_clients`. The `live` and `notchpay-sandbox` overlays name a `dashboard.merchant_id`; the base file and the `sandbox` overlay do not, and none of the four writes a `service_clients` entry. The staff sign-in's own blocks, `staff_auth` and `dashboard_client`, are described on [Dashboard authentication](/dashboard/authentication).
