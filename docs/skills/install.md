---
title: Installing more than one skill
description: npx skills add fetches one directory and pins its hash.
sources:
  - skills-lock.json
skills:
  - vpay
---

# Installing more than one skill

Part of [Agent skills](/skills/).

```bash
npx skills add https://github.com/vaam-apps/vpay-skills --skill vpay
npx skills add https://github.com/vaam-apps/vpay-skills --skill vpay-merchant-api
npx skills add https://github.com/vaam-apps/vpay-skills --skill vpay-webhooks
```

`npx skills add` fetches one directory into `.agents/skills/` and pins its hash in `skills-lock.json`. vpay uses the same mechanism for the skills it consumes, [`skills-lock.json`](vpay:skills-lock.json).

See [vaam-apps/vpay-skills](https://github.com/vaam-apps/vpay-skills): the skills, `coverage.json` and the `verify-coverage` gate.
