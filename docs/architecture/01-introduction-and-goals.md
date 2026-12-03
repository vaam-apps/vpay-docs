---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 1. Introduction and goals

vpay-docs is the human documentation for [vpay](https://github.com/vaam-apps/vpay),
a Stripe-shaped payment gateway for Cameroon mobile money rails. It is a
VitePress site, published to GitHub Pages at
[vpay-oss.vaam.store](https://vpay-oss.vaam.store).

## Three tiers, one rule

| Tier                                                               | For                                       | Pinned to                        |
| ------------------------------------------------------------------ | ----------------------------------------- | -------------------------------- |
| [vpay `docs/`](https://github.com/vaam-apps/vpay/tree/master/docs) | contributors: the exhaustive record       | the commit it lives in           |
| **vpay-docs** (this repository)                                    | people evaluating, integrating, operating | a vpay **release tag**           |
| [vpay-skills](https://github.com/vaam-apps/vpay-skills)            | coding agents already at work             | a vpay commit, stamped per skill |

vpay's rule is that a feature lands in three places or it hasn't landed. This
repository is the human tier, and it holds itself to vpay's standard: **a page
that lags is worse than none, because people trust it.**

## Quality goals

| Goal     | What it means                                                               | Checked by                                        |
| -------- | --------------------------------------------------------------------------- | ------------------------------------------------- |
| Truthful | Every claim on a page is supported by vpay at the tag in `vpay.lock.json`   | `tools/verify-parity.mjs`, and a person's re-read |
| Current  | A new vpay release opens one draft pull request that lists every stale page | `.github/workflows/release-parity.yml`            |
| Linked   | A link to a page here, to vpay or to a skill resolves                       | `vitepress build` and `tools/verify-parity.mjs`   |
| Short    | No page is over 2,400 words, about a 10-minute read                         | `tools/check-page-length.mjs`                     |

## Stakeholders

- **Readers**: people evaluating, integrating or operating vpay.
- **Contributors**: the people who re-read the pages for each vpay release
  ([CONTRIBUTING.md](../../CONTRIBUTING.md)).
- **vpay's maintainers**: their release tags and `docs/` are the source these
  pages summarise.
