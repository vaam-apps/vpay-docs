---
title: What the parity check cannot see
description: It checks that a claim exists, not that it is true.
sources:
  - docs/README.md
skills:
  - vpay-docs-status
---

# What the parity check cannot see

Part of [How these docs stay current](/about/parity). It checks that a claim **exists**, not that it is **true**. A page can list `docs/flows/ledger.md` in its sources and still misdescribe the ledger. That is why a release produces a draft PR a person must sign off, not an automatic lock bump. The stale list tells a reviewer where to look. It cannot do the reading.

Three smaller blind spots:

- **Anchors.** `vpay:docs/flows/x.md#heading` is checked for the file, not the heading. vpay's own `verify-links` has the same limit.
- **vpay's working record.** `docs/status/`, `docs/plans/`, `docs/rfc/` and `docs/reference/` need no page here. Pages link to them where a reader needs the detail.
- **Sub-pages.** A flow vpay split into an overview and a directory (webhooks, dashboard and others) must have its overview covered. Its sub-pages count as stale when they change, but only if a page lists them.
