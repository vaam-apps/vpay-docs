---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 12. Glossary

| Term                | Meaning                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Lock                | `vpay.lock.json`: the vpay release tag and the vpay-skills commit every page was verified against                             |
| Signed lock         | A lock whose two `verifiedAt` fields hold a date, written by the person who re-read the pages                                 |
| Parity              | Every page's claims resolve at the locked tag, and every vpay page a reader needs has a page here (`tools/verify-parity.mjs`) |
| Parity pull request | The draft pull request `release-parity.yml` opens for a new vpay release, titled `docs: parity with vpay vX.Y.Z`              |
| Stale page          | A page whose vpay sources changed between the locked tag and a newer release                                                  |
| Source              | A vpay path a page summarises, listed in its `sources:` frontmatter                                                           |
| `vpay:` link        | A link to vpay's file at the locked tag, such as `[flow](vpay:docs/flows/money.md)`                                           |
| `skill:` link       | A link to a skill at the locked vpay-skills commit, such as `[vpay-payments](skill:vpay-payments)`                            |
| Status              | A page's `status:` frontmatter, shown as a chip: `built`, `partial`, `unproven` or `not-built`                                |
| Unproven            | The code exists and has never met the real system                                                                             |
| Tier                | One of the three places a vpay feature is documented: vpay's `docs/`, this site, vpay-skills                                  |
