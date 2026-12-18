---
title: "Configuration: the four shipped files"
description: What application.yml and its three overlays are for.
status: partial
sources:
  - docs/flows/configuration.md
  - config/application.yml
  - config/application-notchpay-sandbox.yml
skills:
  - vpay-ops
---

# The four shipped files

Part of [A profile selects a file](/operate/configuration-profile). The repository ships four files; none is a production configuration.

- `application.yml` is deliberately sandbox-shaped (`livemode: false`, rail hosts pointing at the compose WireMock stubs).
- `application-sandbox.yml` is the CLI's default profile.
- `application-live.yml` is a _prod-shaped local_ overlay: it still has `livemode: false`, but points `mtn_momo` at MTN's real sandbox. It is what the [live sandbox runbook](/operate/runbooks-live-sandbox#live-sandbox-test) runs.
- `application-notchpay-sandbox.yml`, new in v0.9.0, does the same for `notchpay` and Notch Pay's real sandbox, with `notchpay` as its only rail. It is what the [Notch Pay sandbox runbook](/operate/runbooks-notchpay-sandbox#test-notch-pay-against-its-sandbox) runs. It took six test-mode payments through that sandbox on 2026-10-21 and -22.

Under the Notch Pay file the rail's `callbacks.register` is `check`, so a worker started for the runbook lists the sandbox account's webhook endpoints but never creates one; registering is a deliberate step of the runbook (B4), which changes that line to `ensure`. It configures no webhook signing secret, so vpay's signature check answers `NoSecret` under it.
