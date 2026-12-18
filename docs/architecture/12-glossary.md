---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 12. Glossary

- **Lock**: `vpay.lock.json`, the vpay release tag and vpay-skills commit every page was verified against.
- **Signed lock**: a lock whose two `verifiedAt` fields hold a date, written by the person who re-read the pages.
- **Parity**: every page's claims resolve at the locked tag, and every vpay page a reader needs has a page here (`tools/verify-parity.mjs`).
- **Parity pull request**: the draft pull request `release-parity.yml` opens for a new vpay release, titled `docs: parity with vpay vX.Y.Z`.
- **Stale page**: a page whose vpay sources changed between the locked tag and a newer release.
- **Source**: a vpay path a page summarises, in its `sources:` frontmatter.

More terms: [glossary, continued](12-glossary-more.md).
