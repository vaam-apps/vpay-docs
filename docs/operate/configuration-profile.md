---
title: "Configuration: a profile selects a file"
description: A profile selects values, never behaviour, and how overlays merge.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# A profile selects a file, never a code path {#a-profile-selects-a-file-never-a-code-path}

Part of [Configuration](/operate/configuration). vpay borrows Spring Boot's idiom: `config/application.yml` is the base, and `application-{profile}.yml` in the same directory is deep-merged over it. The rule that makes this safe is strict: **a profile may select values, never behaviour.** There is a sandbox _environment_ (a deployment whose YAML points at rail sandboxes or WireMock, with its own database) but there is no sandbox _mode_: no `if (sandbox)`, no code that exists only outside production.

```mermaid
flowchart LR
  IMG["one image, one binary"] --> S["--profile sandbox"]
  IMG --> L["--profile live"]
  S --> SY["application.yml + application-sandbox.yml"]
  L --> LY["application.yml + application-live.yml"]
  SY --> SD[("its own database")]
  LY --> LD[("its own database")]
```

Two merge details matter when you write an overlay. Dictionaries merge key by key, so an overlay only needs the keys that differ. **Lists replace wholesale**: `providers` and `merchant_clients` in an overlay are the complete lists for that profile, which is why `config/application-live.yml` restates its one merchant and one rail in full.
