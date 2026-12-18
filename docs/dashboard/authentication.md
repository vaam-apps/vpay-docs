---
title: Dashboard authentication
description: The two ways onto /dash/v1 in this release, a signed message under a console key and a staff sign-in.
status: partial
sources:
  - docs/flows/dashboard-auth.md
  - docs/adr/0036-the-console-is-a-signed-message-under-a-paired-key.md
skills:
  - vpay-dashboard
---

# Dashboard authentication

<Release /> rebuilt how a person reaches `/dash/v1`, twice in one release. It now has two doors, one credential per request:

- **A console key**: every request is a signed COSE_Sign1 message.
- **A staff sign-in**, served only where `auth.methods` serves `human_login`.

[The two doors in full](/dashboard/authentication-two-doors). Agents load [vpay-dashboard](skill:vpay-dashboard).

- [The two doors](/dashboard/authentication-two-doors), [what the application can do](/dashboard/authentication-app)
- [Which door a deployment has](/dashboard/authentication-doors), [its boot rules](/dashboard/authentication-doors-rules)
- [The console key](/dashboard/authentication-key), [pairing a key](/dashboard/authentication-pairing), [its lifetime](/dashboard/authentication-pairing-rules), [one signed request](/dashboard/authentication-signed)
- [Upgrading from v0.15.0](/dashboard/authentication-upgrade), [the rest](/dashboard/authentication-upgrade-more)
- Status: [now](/dashboard/authentication-status), [the rest](/dashboard/authentication-status-more); [go deeper](/dashboard/authentication-deeper)
- [Staff sign-in](/dashboard/authentication-staff)
