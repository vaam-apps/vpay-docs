---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 6. Runtime view

The one scenario that matters: a vpay release makes some pages stale, and the
site says so until a person re-reads them. Readers get the same loop on
[How these docs stay current](../about/parity.md).

## What keeps it true

[`vpay.lock.json`](../../vpay.lock.json) names the vpay release every page was
verified against, and the vpay-skills commit the skill references resolve to.
[`tools/verify-parity.mjs`](../../tools/verify-parity.mjs) fails in both directions:

- **vpay → docs**: a vpay flow doc, runbook, ADR or SDK package with no page
  here listing it in `sources:`
- **docs → vpay**: a `sources:` path or `vpay:` link that doesn't exist at the
  locked tag
- **docs ↔ skills**: a skill a page names that doesn't exist, or a skill that no
  page references
- **release**: with `--release vX.Y.Z`, every page whose vpay sources changed
  since the locked tag

Two workflows run it:

- [`verify.yml`](../../.github/workflows/verify.yml) runs on every PR and push. It
  does the parity check, prettier and a production build against exactly what
  the lock names. On `main` it deploys to Pages.
- [`release-parity.yml`](../../.github/workflows/release-parity.yml) runs every 3
  hours, and on the `vpay-release` dispatch vpay's `notify-docs` workflow
  sends when a tag lands (merged in
  [vaam-apps/vpay#246](https://github.com/vaam-apps/vpay/pull/246); it has
  dispatched on each vpay tag since v0.5.0). When vpay's latest release is newer than the lock, it opens **one
  draft PR** for that release, using the org's `vaam-apps` App token so the PR
  gets CI. The PR points the lock at the new tag and **clears both
  `verifiedAt` dates**, so its `verify` check fails and lists every stale
  page. **It never blocks vpay's release and never signs the lock off.** A
  person re-reads the pages on that branch and writes the dates back.

## The release, in order

```mermaid
sequenceDiagram
  participant V as vpay
  participant R as release-parity.yml
  participant P as Parity pull request
  participant C as verify.yml
  participant H as A person
  V->>R: vpay-release dispatch (or the 3-hour schedule)
  R->>R: is vpay's latest release newer than the lock?
  R->>P: bump-lock.mjs, then open one draft pull request
  P->>C: CI runs on the pull request
  C-->>P: fails: verifiedAt unset, lists the stale pages
  H->>P: re-reads the stale pages, fixes them, writes both dates
  P->>C: CI runs again
  C-->>P: parity holds, prettier and the build pass
  H->>P: marks it ready
```

## The lock's states

```mermaid
stateDiagram-v2
  [*] --> Signed
  Signed --> Unsigned: bump-lock.mjs moves the tag, clears verifiedAt
  Unsigned --> Signed: a person re-reads the stale pages and writes the dates
  Unsigned --> Unsigned: refused: verify-parity.mjs fails while a date is unset
  Signed --> Signed: verify.yml on every pull request and push
```

The bot never writes a date: "the files still exist" is not "the pages are
true" (`.github/workflows/release-parity.yml`). The steps a person follows are
in [CONTRIBUTING.md](../../CONTRIBUTING.md).
