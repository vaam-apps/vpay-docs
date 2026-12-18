---
title: "Deployment on Kubernetes: staff single sign-on"
description: SSO is configured in the overlay, not in a chart value.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
skills:
  - vpay-ops
---

# Staff single sign-on {#staff-single-sign-on}

Part of [Deployment on Kubernetes](/operate/deployment-kubernetes). More: [its egress](/operate/deployment-kubernetes-sso-egress).

Staff can sign in to the dashboard through an external OpenID Connect provider where the overlay serves `human_login` ([Staff sign-in](/dashboard/authentication-staff-sso#single-sign-on)). **It is configured in the profile overlay, not in a chart value**: a `staff_auth.sso` block in `config.overlay` is the whole switch, and a release whose overlay has none renders exactly what it did before. Things the YAML does not say:

- **The client secret is a `${VAR}` the overlay names**, so it is a key in the `rails.existingSecret` Secret. Add it before the overlay that writes the block rolls out: an unresolved `${…}` is exit 78 on every vpay process, not an empty string.
- **`redirect_uri` is the dashboard's callback**, `<dashboard.publicOrigin>/api/auth/sso/callback`, registered at the provider. The chart cannot check it; a mismatch fails at sign-in, not at install.
