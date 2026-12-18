---
title: Run the tests
description: just verify, test, test-e2e and ci, and what each needs.
status: built
sources:
  - justfile
  - compose.e2e.yml
skills:
  - vpay-tooling
---

# Run the tests

Part of [Run it locally](/guide/quickstart).

| Command         | Needs                                           | Runs                                                                                                                          |
| --------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `just verify`   | Rust, and the pinned `cratestack` CLI on `PATH` | The self-check gates, plus one advisory report                                                                                |
| `just test`     | **Docker**, Node                                | `cargo nextest`, doctests and `pnpm -r test`. The Postgres suites use testcontainers and **fail**, never skip, without Docker |
| `just test-e2e` | Docker, Cypress's binary                        | Builds the images, boots the three compose files, runs four Cypress specs, tears down. CI's `e2e` job does the same           |
| `just ci`       | All of the above except the browser             | What to run before a PR: CI's self-checks, `rust`, `web` and supply-chain steps, in CI's order                                |

`just ci` covers `just verify` and `just test`, not `just test-e2e`.

More: [what `just ci` leaves out](/guide/quickstart-tests-extra).
