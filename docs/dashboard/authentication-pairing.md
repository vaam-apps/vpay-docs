---
title: "Dashboard authentication: pairing a key"
description: The two doors that register a key in console_keys.
status: partial
sources:
  - docs/flows/dashboard-auth.md
skills:
  - vpay-dashboard
---

# Pairing a key {#pairing-a-key}

Part of [The console key](/dashboard/authentication-key). A key reaches `console_keys` by exactly two doors, and both run the same function:

```mermaid
sequenceDiagram
    autonumber
    participant B as Console (browser)
    participant P as Admin phone (vaam)
    participant V as vaam (a registered service)
    participant S as /svc/v1 (vpay-server)
    participant D as Postgres
    B->>B: generate a non-extractable P-256 key, sign a proof of possession
    B->>P: show the pairing request
    P->>V: the admin approves, vaam knows who the person is
    V->>S: POST /svc/v1/console_keys, signed under vaam's Ed25519 key
    S->>S: vaam's key holds console_pairing? proof within 300 s and valid?
    S->>D: find the person by (vaam, vaam user id)
    S->>S: an administrator, disabled, or another merchant's? refuse
    S->>D: store the key, expires 720 h after pairing
    S-->>V: 201 thumbprint, staff member, expiry
```

- **From a service.** `POST /svc/v1/console_keys` is called by a service listed in `service_clients` whose entry carries the `console_pairing` capability. A capability is a field of the YAML and nothing else: no route, row or environment variable can grant one. A first pairing provisions the person as a **plain member** of `dashboard.merchant_id`, `is_admin = false`, with the member, the link to vaam and the key in one transaction.
- **The break-glass.** An operator with database access runs `vpay-server staff pair-key --staff <email|stf_…> --public-key <key>` for an existing, active member. It creates no member and changes no flag.
