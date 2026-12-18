---
title: Unsigned bumps from v0.10 to v0.12
description: Which later bump PRs were merged unsigned and how big each re-read was.
sources:
  - CHANGELOG.md
skills:
  - vpay-docs-status
---

# Unsigned bumps from v0.10 to v0.12

Part of [When a bump is merged unsigned](/about/parity-unsigned).

- vpay tagged v0.10.0, v0.10.1 and v0.10.2 within a day, and the bot opened a PR for each. The first two were closed unmerged once the next release superseded them, so `main` never pointed at either. The v0.10.2 PR was merged unsigned. Its `previous` is v0.9.1, which had been signed, so its re-read covered everything the three v0.10 releases changed.
- vpay tagged v0.10.3 and v0.10.4 on 2026-10-22 and v0.11.0 on 2026-10-23. The v0.10.3 and v0.10.4 PRs were merged unsigned. The v0.11.0 PR recorded the unsigned v0.10.4 as `previous`, so its stale list named 30 pages, only what v0.11.0 changed. The re-read that signed the lock against v0.11.0 started from v0.10.2, the last release a person signed, and covered 33.
- That lock was signed, so the v0.12.0 PR's `previous` is the signed v0.11.0, and its stale list of 32 pages was the whole re-read.
