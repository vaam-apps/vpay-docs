---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 6. Runtime view

The one scenario that matters: a vpay release makes some pages stale, and the site says so until a person re-reads them. Readers get the same loop on [How these docs stay current](../about/parity.md).

## What keeps it true

[`vpay.lock.json`](../../vpay.lock.json) names the vpay release every page was verified against, and the vpay-skills commit skill references resolve to. [`tools/verify-parity.mjs`](../../tools/verify-parity.mjs) fails in both directions:

- **vpay → docs**: a vpay flow doc, runbook, ADR or SDK package with no page listing it in `sources:`.
- **docs → vpay**: a `sources:` path or `vpay:` link that does not exist at the locked tag.
- **docs ↔ skills**: a skill a page names that does not exist, or a skill no page references.
- **release**: with `--release vX.Y.Z`, every page whose vpay sources changed since the locked tag.

More: [the workflows](06-workflows.md), [the release in order](06-release-order.md).
