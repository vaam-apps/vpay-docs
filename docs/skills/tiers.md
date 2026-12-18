---
title: Three audiences, three tiers
description: vpay's docs, this site and vpay-skills, and how drift between them is caught.
sources:
  - AGENTS.md
skills:
  - vpay
---

# Three audiences, three tiers

Part of [Agent skills](/skills/). A person reading this site and an agent loading a skill need different things from the same facts. vpay keeps both, plus its own exhaustive record, and gates the drift between them. Code at a release tag feeds vpay's `docs/` (flows, status, ADRs: **the source of truth**) through machine-checked Status sections. Those feed this site, checked by `verify-parity` on every release, and the skills, checked by `verify-coverage` daily against vpay's `master`. Every page here links its skills.

- **vpay `docs/`.** Written for a contributor who needs every detail. Judged on whether it is complete and dated. Pinned to the commit it lives in. Drift caught by vpay's own seventeen gates.
- **This site.** For a person evaluating, integrating or operating vpay. Judged on whether it is clear and true of the release. Pinned to a vpay **release tag** in `vpay.lock.json`. Drift caught by `verify-parity`, on every vpay release.
- **vpay-skills.** For an agent making a change **now**. Judged on whether an agent that read only this would get it right first time. Pinned to a vpay **commit**, stamped in every `SKILL.md`. Drift caught by `verify-coverage`, daily.

vpay's [AGENTS.md](vpay:AGENTS.md) names all three tiers: an ADR, a flow doc, a runbook, a skill for an **agent**, and this site for a **person**.
