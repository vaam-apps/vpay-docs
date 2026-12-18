---
title: "Staff sign-in: the session"
description: Token storage, the two time bounds and the states.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
skills:
  - vpay-dashboard
---

# The session {#the-session}

Part of [Staff sign-in](/dashboard/authentication-staff). The session token is 256 bits from the OS CSPRNG, and vpay stores only its SHA-256, so a dump of `staff_sessions` yields no usable session.

- **Absolute**: 12 hours from creation. Moved by nothing.
- **Idle**: 30 minutes since the last accepted request. Moved by every accepted request.

```mermaid
stateDiagram-v2
    [*] --> pending_totp: password accepted
    pending_totp --> authenticated: TOTP code accepted
    authenticated --> authenticated: a request (idle clock restarts)
    authenticated --> [*]: sign-out deletes the row
    pending_totp --> [*]: sign-out
    authenticated --> expired: 12 h absolute, or 30 min idle
    pending_totp --> expired: 12 h absolute, or 30 min idle
    expired --> [*]
```

Both bounds are checked on **read** and delete nothing. **Signing out deletes the row**, so the dashboard's server can no longer obtain the access token it carries; the token itself stays valid for the rest of its TTL, and the OP has no revocation endpoint. If vpay does not confirm the sign-out, the application keeps the cookie and says so.
