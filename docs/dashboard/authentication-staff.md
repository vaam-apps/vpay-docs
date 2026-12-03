---
title: Staff sign-in
description: How staff sign in to the merchant dashboard with `human_login`, and who is an admin.
status: partial
sources:
  - docs/flows/dashboard-auth.md
  - docs/flows/dashboard-auth/human-login.md
  - docs/flows/dashboard-auth/sso.md
  - docs/adr/0036-the-console-is-a-signed-message-under-a-paired-key.md
  - docs/adr/0009-dashboard-oidc-provider.md
  - docs/adr/0017-staff-authentication.md
  - docs/adr/0018-cross-tenant-admin-reads.md
  - docs/adr/0019-credential-model.md
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
  - docs/status/verification/2026-10-26-argon2-0-6.md
  - docs/status/verification/2026-10-30-vpa5a-dashboard-sign-in.md
skills:
  - vpay-dashboard
---

# Staff sign-in

Part of [Dashboard authentication](/dashboard/authentication).

## The staff sign-in (`human_login`)

Where `human_login` is served, a person signs in against a staff table vpay
owns, and the dashboard application's own server runs an OAuth
authorization-code grant with PKCE against vpay's **in-process** OpenID
Provider. The resulting `/dash/v1` access token never reaches the browser.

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

**There is no sign-up.** `vpay-server staff add --merchant … --email … --name …`
creates a member. Where `human_login` is served it also prints a one-time
password on stdout and marks the account `password_change_required`; where it
is not, it prints the member's `stf_…` id and writes no credential. An optional
`--admin` grants cross-tenant **reads** ([below](#admins)). The other way a
member appears is a first [single sign-on](#single-sign-on).

**The password** is hashed with argon2id at OWASP's first parameter set (19 MiB,
two passes, one lane), with a deployment pepper as argon2's secret input. The
`argon2` crate is 0.6 since v0.15.0; a hash 0.5.3 wrote still verifies
([verification](vpay:docs/status/verification/2026-10-26-argon2-0-6.md)).
Credentials live in one `credentials` table: three of its eight declared kinds
are implemented (`password`, `totp` and `oidc`, the last keyed on
`(issuer, subject)` and never on email).

**The application follows the `302` itself**, so a browser never sees a code, a
verifier or a token, and there is no page at `redirect_uri`: it is a string both
legs must spell identically. **There is no refresh token, and there never was
one on this surface**; a `refresh_token` request is a `400` while the method is
served. The application mints the token from the session at the first render
and runs the code leg again when 80% of its life has passed. Its TTL is
`staff_auth.access_token_ttl_seconds`, 900 by default, bounded 10 to 3600.

**What a token must clear on every request.** Audience
`dashboard_client.client_id`, the registration's single scope, and a
`vpay_merchant_id` claim equal to the dashboard's tenant, which only this grant
stamps, so no `client_credentials` token can read `/dash/v1`. Then the member is
re-read (active, this merchant) and the tenant resolved through the **same**
function a console key goes through. A session's answers are plain JSON and
carry none of the signed transport's protections: that is the trade a
deployment makes by serving the method.

### The session

The session token is 256 bits from the OS CSPRNG, and vpay stores only its
SHA-256, so a dump of `staff_sessions` yields no usable session.

| Bound    | Value                                      | Moved by               |
| -------- | ------------------------------------------ | ---------------------- |
| Absolute | 12 hours from creation                     | nothing                |
| Idle     | 30 minutes since the last accepted request | every accepted request |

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

Both bounds are checked on **read** and delete nothing. **Signing out deletes
the row**, so the dashboard's server can no longer obtain the access token it
carries; the token itself stays valid for the rest of its TTL, and the OP has no
revocation endpoint. If vpay does not confirm the sign-out, the application
keeps the cookie and says so.

**The cookie needs a secure origin.** The application keeps the session in
`__Host-vpay_dash_session` (and an enrolment secret in
`__Host-vpay_dash_enrolment`): `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`,
no `Domain`. A browser stores those over `https`, and over `http` only on
`localhost`. Reached over plain `http` on any other host, the sign-in succeeds
and does not stick. Put the dashboard behind TLS. The rename from
`vpay_dash_session` signs out any browser that held the old name.

### Every refusal is one answer

No such address, wrong password, disabled account, wrong or replayed code,
expired, idle or forged session, a session at the wrong stage: one `401`, one
sentence. The step that refused goes to the log, never the body. An address
with no account still costs one argon2id verification, so the answers match in
**timing** as well as shape.

### Rate limits

Counted in Postgres, so every replica spends from one budget: ten sign-in
attempts per five minutes per email **and** per source address, with every
wrong TOTP code spending from the same budget, and five current-password
attempts per session. An attempt over budget is refused before any argon2id
work. The source address is the transport peer unless
`staff_auth.trusted_proxies` names the proxies whose `X-Forwarded-For` is
believed; empty, the default, means one per-address budget per proxy, which
behind a reverse proxy is the whole deployment's.

### Single sign-on

With `staff_auth.sso` written, the human step can federate to an OpenID Connect
provider such as Keycloak
([ADR-0030](vpay:docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md)).
It is served exactly when `human_login` is: there is no switch of its own, and a
provider that cannot be built is a boot refusal. Password and TOTP stay mounted
beside it as the break-glass path.

**Only the human step federates.** vpay redeems the provider's code, verifies
its id_token (signature from the provider's published keys, `iss`, `aud`,
`azp`, `exp`, `iat`, the flow's `nonce`), requires the person to be in
`required_group`, and requires a second factor: the token's `amr` must intersect
`accepted_amr`, or its `acr` be in `accepted_acr`. For Keycloak the rule is
`accepted_amr: [otp]`. When the second factor is the token's only defect, vpay
sends the browser back to the provider once with `prompt=login`. A successful
callback ends in the same `authenticated` session the TOTP step ends in.

The first successful sign-in of a person in the group **creates the staff
member**, bound to `dashboard_client.merchant_id` and never an admin; an email
that already belongs to an unlinked member is refused, never linked. Members
who signed in through SSO before this release kept their `oidc` credential and
resolve to the same member again.

**In the dashboard application** a single sign-on button is drawn beside the
email question only when vpay serves `human_login`, `GET /dash/v1/staff/sso`
says `enabled: true`, and the container sets `VPAY_DASHBOARD_SSO_ISSUER`. A
status read that fails says SSO could not be checked; the button is never hidden
silently. The provider's redirect URI is the application's
`/api/auth/sso/callback`, which `staff_auth.sso.redirect_uri` must name. A
provider whose authorization endpoint is on another origin than its issuer
(AWS Cognito, Entra ID v1, Azure AD B2C behind a custom domain) is refused.

**Not built:** linking an existing password member to an SSO identity, logout at
the provider, a continuous group check, and any end-to-end case: no browser has
completed an SSO sign-in, because the compose stack has no identity provider.

### Recovering a member who lost a password or an authenticator

There is no command for either. A lost authenticator is the member's TOTP
credential and sessions deleted in SQL, after which the next password sign-in
enrols a fresh one. A lost password is the member deleted and added again with
`staff add`, which also deletes their console keys and changes their `stf_…`
id. The statements are in vpay's
[deploy runbook](vpay:docs/runbooks/deploy-and-rollback.md#staff-who-lost-a-password-or-an-authenticator).

## Admins {#admins}

A staff member with `is_admin` may add `?merchant_id=` to a `/dash/v1` read to
scope it to any merchant the deployment registers, one at a time; without the
parameter it is their own merchant. For a non-admin the parameter is not even
parsed. The rule is the same whichever door the request came through
([ADR-0018](vpay:docs/adr/0018-cross-tenant-admin-reads.md)). An admin still
cannot write.
