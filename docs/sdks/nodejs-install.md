---
title: "Node.js SDK: install"
description: Building the SDK in the workspace, or installing it from npm.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# Install

Part of [Node.js SDK](/sdks/nodejs).

Inside the vpay workspace it is a workspace package:

```bash
pnpm --filter @vaam-apps/vpay-sdk build
```

Building it there needs Rust, the `wasm32-unknown-unknown` target and `wasm-bindgen-cli` at the version `Cargo.lock` pins (`just wasm-build` says which to install).

From the npm registry, the package ships the compiled `.wasm` and there is nothing to build:

```bash
pnpm add @vaam-apps/vpay-sdk
```

::: info On npm since 2026-09-19
`release.yml`'s `publish-node-sdk` job publishes the package on every `v*` tag. The first version on the registry was `0.2.1`, and the package's [README](vpay:sdks/nodejs/README.md) records `0.2.1` through `0.4.1` listed on 2026-09-23. The manifest in <Release /> is version `0.16.0`.

Being published proves nothing about what the server it talks to serves: see [what its tests talk to](/sdks/nodejs-tests).
:::
