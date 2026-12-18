---
title: How a page declares what it covers
description: Frontmatter that the check and the page's chips both read.
sources:
  - docs/README.md
skills:
  - vpay-docs-status
---

# How a page declares what it covers

Part of [How these docs stay current](/about/parity). Every page starts with frontmatter the check reads:

```yaml
---
title: Payment lifecycle
status: partial # built · partial · unproven · not-built
sources: # paths in vpay, at the locked tag
  - docs/flows/payment-lifecycle.md
skills: # vpay-skills skills on the same ground
  - vpay-payments
---
```

The same fields drive what you see: the status chip at the top, and the "Source of truth" and "Agent skills" box at the bottom. A reader and the check read the same claim.

In text, `[the flow](vpay:docs/flows/money.md)` links to vpay's file at the locked tag, and `[vpay-payments](skill:vpay-payments)` links to a skill at the pinned vpay-skills commit. Pages never hard-code a version, so bumping the lock moves every link at once, and the check verifies each still exists.
