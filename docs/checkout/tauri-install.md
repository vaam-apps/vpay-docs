---
title: "Tauri checkout: adding the crate"
description: Cargo, registration and the capability a Tauri app needs.
status: partial
sources:
  - sdks/tauri
skills:
  - vpay-sdks
---

# Adding the crate

Part of [Using it](/checkout/tauri-using). In a Tauri app you also add the crate to `src-tauri/Cargo.toml`, from git and not by version, because it is on no registry. Then register it and grant its permission. From the plugin's README:

```toml
[dependencies]
tauri-plugin-vpay-checkout = { git = "https://github.com/vaam-apps/vpay", branch = "master" }
```

```rust
tauri::Builder::default()
    .plugin(tauri_plugin_vpay_checkout::init())
```

```json
{ "permissions": ["vpay-checkout:default"] }
```

The README asks you to pin with `tag = "vX.Y.Z"` or `rev = "<sha>"` rather than `branch` for anything you ship. Without the capability in `src-tauri/capabilities/default.json`, Tauri denies both commands and `start` answers `unresolved` with `platform_window_failed`. That is correct, and confusing if you do not know to look there.
