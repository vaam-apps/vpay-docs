---
title: Who opens the parity PR
description: The vaam-apps app does the mechanical half; only a person writes the dates.
sources:
  - release-please-config.json
skills:
  - vpay-docs-status
---

# Who opens the parity PR

Part of [The release loop](/about/parity-loop).

The PR is opened with a token from the org's `vaam-apps` GitHub App, because GitHub runs no workflows for what the default token does, so such a PR would get no check. The bot does the mechanical half: it moves the tag, the commit and the vpay-skills commit, and records where the lock came from. It **never** writes the `verifiedAt` dates. Only a person does, and until then the check stays red.

The fast path is a `vpay-release` dispatch from vpay's [`notify-docs`](https://github.com/vaam-apps/vpay/blob/master/.github/workflows/notify-docs.yml), merged 2026-09-23 ([vaam-apps/vpay#246](https://github.com/vaam-apps/vpay/pull/246)). `release-parity` runs show one arriving on each vpay tag date from v0.5.0 to v0.16.0. The 3-hourly poll is the fallback.
