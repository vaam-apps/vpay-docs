---
title: Test and build problems
description: Cypress, rootless Docker and musl build failures.
status: built
sources:
  - justfile
skills:
  - vpay-troubleshooting
---

# Test and build problems

Part of [demo problems](/guide/quickstart-problems).

| Symptom                                      | Cause and fix                                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Cypress will not start                       | `pnpm install` does not fetch its binary. Run `pnpm exec cypress install`, or set `CYPRESS_INSTALL_BINARY=0` to skip it. |
| testcontainers cannot find Docker (rootless) | `DOCKER_HOST=unix:///run/user/$(id -u)/docker.sock cargo nextest run --workspace`                                        |
| `just build-dist` fails for the musl target  | `rustup target add x86_64-unknown-linux-musl`                                                                            |
