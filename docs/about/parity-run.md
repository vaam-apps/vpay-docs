---
title: Run the parity check yourself
description: Clone the three repositories and run pnpm verify.
sources:
  - docs/README.md
skills:
  - vpay-tooling
---

# Run the parity check yourself

Part of [How these docs stay current](/about/parity).

```bash
git clone https://github.com/vaam-apps/vpay-docs && cd vpay-docs
git clone https://github.com/vaam-apps/vpay ../vpay
git -C ../vpay checkout "$(node -p 'require("./vpay.lock.json").vpay.tag')"
git clone https://github.com/vaam-apps/vpay-skills ../vpay-skills
pnpm install
pnpm verify     # parity against the locked tag
pnpm dev        # the site, with release notes from ../vpay
```

To see what a newer release would ask of these pages:

```bash
git -C ../vpay fetch --tags && git -C ../vpay checkout v0.5.0
node tools/verify-parity.mjs --release v0.5.0
```
