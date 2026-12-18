---
title: "Staff sign-in: the code grant and the token"
description: The app follows the 302 itself, and what a token must clear.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
skills:
  - vpay-dashboard
---

# The code grant and the token

Part of [Staff sign-in](/dashboard/authentication-staff).

**The application follows the `302` itself**, so a browser never sees a code, a verifier or a token, and there is no page at `redirect_uri`: it is a string both legs must spell identically. **There is no refresh token, and there never was one on this surface**; a `refresh_token` request is a `400` while the method is served. The application mints the token from the session at the first render and runs the code leg again when 80% of its life has passed. Its TTL is `staff_auth.access_token_ttl_seconds`, 900 by default, bounded 10 to 3600.

**What a token must clear on every request.** Audience `dashboard_client.client_id`, the registration's single scope, and a `vpay_merchant_id` claim equal to the dashboard's tenant, which only this grant stamps, so no `client_credentials` token can read `/dash/v1`. Then the member is re-read (active, this merchant) and the tenant resolved through the **same** function a console key goes through. A session's answers are plain JSON and carry none of the signed transport's protections: that is the trade a deployment makes by serving the method.
