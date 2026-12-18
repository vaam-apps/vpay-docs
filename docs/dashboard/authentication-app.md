---
title: "Dashboard authentication: what the application can do"
description: The application signs a person in and reads nothing from /dash/v1.
status: partial
sources:
  - docs/status/frontend.md
skills:
  - vpay-dashboard
---

# What the application can do with them

Part of [Dashboard authentication](/dashboard/authentication). What the dashboard application can do with the two doors is narrower. It signs a person in with a password and an authenticator code, or with single sign-on, and lands them on an account page that says who they are, which merchant they read, and lets them sign out. **It reads nothing from `/dash/v1`**: the payments, refunds, deliveries and customers pages were deleted and come back with VP-6b, which is also when the application learns to hold and sign with a console key. Until then the way in with a key is a client that signs requests, not the application. See [the dashboard](/dashboard/).
