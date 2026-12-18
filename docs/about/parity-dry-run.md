---
title: A real parity run
description: A dry run on 2026-09-23 and what v0.5.0 then did.
sources:
  - CHANGELOG.md
skills:
  - vpay-docs-status
---

# A real parity run

Part of [How these docs stay current](/about/parity). On 2026-09-23 vpay's `master` was four commits past v0.4.1: the Tauri v2 checkout plugin and its follow-ups. Tagged locally as a stand-in release (not a real vpay tag), the check printed this, trimmed:

```text
release drift: v0.4.1 → v0.4.2-dryrun, 4 commits, 125 files changed
  [vpay → docs] `docs/flows/tauri-checkout.md` exists in vpay and no page lists it in `sources:`.
  [vpay → docs] `docs/adr/0023-tauri-checkout-plugin.md` exists in vpay and no page lists it in `sources:`.
  [vpay → docs] `sdks/tauri` exists in vpay and no page lists it in `sources:`.
  [release] these pages are verified against v0.4.1; vpay has released v0.4.2-dryrun.
            Re-read the 13 stale page(s) below, then bump vpay.lock.json.
  [stale] docs/guide/quickstart.md <- README.md, examples/README.md, justfile
  [stale] docs/sdks/index.md <- docs/sdks/README.md, docs/sdks/parity.md
  …eleven more
```

That is the work the next release creates: three new vpay pages to write and 13 existing pages to re-read.

It did. vpay **v0.5.0**, tagged on 2026-09-23, carried the Tauri plugin. Within seconds `release-parity` opened [vpay-docs#1](https://github.com/vaam-apps/vpay-docs/pull/1) with the same three missing pages. It listed **31** stale pages, not 13, because the release also carried vpay's corrections to about twenty stale claims ([vaam-apps/vpay#243](https://github.com/vaam-apps/vpay/pull/243)), which changed files under pages the dry run never saw move.
