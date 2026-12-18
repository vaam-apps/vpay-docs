---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 6.2 The release, in order

Part of [Runtime view](06-runtime-view.md).

![The release flow: vpay dispatch, parity pull request, CI, a person marks it ready](/images/architecture-release-order.svg){.diagram}

1. vpay sends the `vpay-release` dispatch (or the 3-hour schedule fires) to `release-parity.yml`.
2. It asks whether vpay's latest release is newer than the lock.
3. If so, `bump-lock.mjs` runs and one draft pull request opens.
4. `verify.yml` runs CI on the PR and fails: `verifiedAt` is unset, and the stale pages are listed.
5. A person re-reads the stale pages, fixes them and writes both dates.
6. CI runs again: parity holds, prettier and the build pass.
7. The person marks it ready.

## The lock's states

![The lock: Signed and Unsigned, and what moves it](/images/architecture-lock-states.svg){.diagram}

The lock is **Signed**. `bump-lock.mjs` moves the tag and clears `verifiedAt`, making it **Unsigned**. A person re-reads the stale pages and writes the dates, making it Signed again. While a date is unset, `verify-parity.mjs` refuses. `verify.yml` re-checks a Signed lock on every pull request and push.

The bot never writes a date: "the files still exist" is not "the pages are true" (`.github/workflows/release-parity.yml`). The steps a person follows are in [CONTRIBUTING.md](../../CONTRIBUTING.md).
