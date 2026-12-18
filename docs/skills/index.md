---
title: Agent skills
description: The agent skills that brief a coding agent on vpay, and how to install them.
sources:
  - AGENTS.md
  - CLAUDE.md
  - skills-lock.json
skills:
  - vpay
  - vpay-merchant-api
  - vpay-webhooks
---

# Agent skills

These pages are for people. **Agent skills** are the same ground written for a coding agent at work in the vpay repository, or in a merchant codebase that talks to vpay. They live in [vaam-apps/vpay-skills](https://github.com/vaam-apps/vpay-skills) and install with one command:

```bash
npx skills add https://github.com/vaam-apps/vpay-skills --skill vpay
```

`vpay` is the orientation skill. Start there, and it routes to the others. A merchant integrating the Node SDK needs only [vpay-merchant-api](skill:vpay-merchant-api) and [vpay-webhooks](skill:vpay-webhooks), not the whole tree.

Pages: [three audiences, three tiers](/skills/tiers), [the parity rule](/skills/parity), [every skill](/skills/every-skill), [by task](/skills/by-task), [installing more than one](/skills/install).
