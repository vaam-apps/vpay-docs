---
title: "Staff sign-in: recovering a member, and admins"
description: A lost password or authenticator, and cross-tenant reads.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
  - docs/adr/0018-cross-tenant-admin-reads.md
skills:
  - vpay-dashboard
---

# Recovering a member who lost a password or an authenticator {#recovering-a-member-who-lost-a-password-or-an-authenticator}

Part of [Staff sign-in](/dashboard/authentication-staff). There is no command for either. A lost authenticator is the member's TOTP credential and sessions deleted in SQL, after which the next password sign-in enrols a fresh one. A lost password is the member deleted and added again with `staff add`, which also deletes their console keys and changes their `stf_…` id. The statements are in vpay's [deploy runbook](vpay:docs/runbooks/deploy-and-rollback.md#staff-who-lost-a-password-or-an-authenticator).

## Admins {#admins}

A staff member with `is_admin` may add `?merchant_id=` to a `/dash/v1` read to scope it to any merchant the deployment registers, one at a time; without the parameter it is their own merchant. For a non-admin the parameter is not even parsed. The rule is the same whichever door the request came through ([ADR-0018](vpay:docs/adr/0018-cross-tenant-admin-reads.md)). An admin still cannot write.
