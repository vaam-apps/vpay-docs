---
title: What the check refuses
description: Seven failures of tools/verify-parity.mjs, in both directions.
sources:
  - CHANGELOG.md
skills:
  - vpay-docs-status
---

# What the check refuses

Part of [How these docs stay current](/about/parity). `tools/verify-parity.mjs` runs in both directions, as vpay's own gates and vpay-skills' `verify-coverage` do: a map checked in one direction goes stale in the direction nobody checks.

- **vpay to docs.** A `docs/flows/` page, runbook, ADR or `sdks/` package exists in vpay and no page here lists it in `sources:`.
- **docs to vpay.** A page's `sources:` entry, or a `vpay:` link in its text, names a path that does not exist at the tag.
- **docs to skills.** A page names a skill vpay-skills does not have.
- **skills to docs.** vpay-skills has a skill no page here references.
- **lock.** `vpay.lock.json` names a tag that does not exist, or whose commit is not the one recorded.
- **release.** Run with `--release vX.Y.Z` for a tag newer than the lock. It lists every page whose sources changed between the two tags.
- **unverified.** `vpay.lock.json` has a `verifiedAt` of `null`, as the bot's PR leaves it. It lists the pages whose sources changed since `vpay.previous`.

The last row makes a release actionable: it prints the pages, and for each the vpay files that changed in that release.
