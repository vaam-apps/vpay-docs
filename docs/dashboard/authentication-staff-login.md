---
title: "Staff sign-in: step by step"
description: The password, the code, and the token, in order.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
skills:
  - vpay-dashboard
---

# The staff sign-in (`human_login`) {#the-staff-sign-in-human-login}

Part of [Staff sign-in](/dashboard/authentication-staff). The resulting `/dash/v1` access token never reaches the browser.

```mermaid
sequenceDiagram
    autonumber
    participant B as Staff browser
    participant A as Dashboard app (server side)
    participant V as vpay /dash/v1
    B->>A: the work email, then the password (one question per screen)
    A->>V: POST /staff/login
    Note over V: rate limited, then argon2id with a pepper
    V-->>A: session token, next step totp or totp_enrolment
    B->>A: six-digit code (a first sign-in shows the QR code)
    A->>V: POST /staff/totp
    Note over V: RFC 6238, plus or minus one step, replay guard
    opt the one-time password is still in force
        B->>A: current password, new password, new password again
        A->>V: POST /staff/password
    end
    A->>V: GET /oauth/authorize with code_challenge
    V-->>A: 302 with a single-use code (60 s), the app follows it
    A->>V: POST /oauth/token with code and code_verifier
    V-->>A: access token, aud = dashboard client_id, vpay_merchant_id claim
    A-->>B: the account page at /
```

**There is no sign-up.** `vpay-server staff add --merchant … --email … --name …` creates a member. Where `human_login` is served it also prints a one-time password on stdout and marks the account `password_change_required`; where it is not, it prints the member's `stf_…` id and writes no credential. An optional `--admin` grants cross-tenant **reads** ([admins](/dashboard/authentication-staff-members#admins)). The other way a member appears is a first [single sign-on](/dashboard/authentication-staff-sso).
