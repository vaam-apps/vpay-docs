---
title: The web apps, SDKs and repository
description: The checkout page, dashboard, SDKs, plugins and how the repository is laid out.
status: partial
sources:
  - README.md
skills:
  - vpay
---

# The web apps, SDKs and repository

Part of [What is vpay](/guide/what-is-vpay).

- **`frontends/apps/checkout`** is the payment page, hosted and embedded (iframe). See [Hosted checkout](/checkout/hosted).
- **`frontends/apps/dashboard`** is where staff sign in. In <Release /> it shows an account page and no payments: the pages that read one merchant's records were deleted and not rebuilt. It observes and does not administer ([ADR-0008](vpay:docs/adr/0008-dashboard-scope.md)). See [Dashboard](/dashboard/).
- SDKs and device plugins: [see below](/guide/what-is-vpay-sdks).

Top level: `backends/` (crates, `apps/vpay-server`, tests), `frontends/` (apps, packages, Cypress e2e), `sdks/`, `examples/`, `schemas/vpay.cstack`, `deploy/helm/vpay` (no cluster run on record), `.xtask/` and `docs/`.

The backend is Rust (edition 2024) with axum, sqlx and rustls only, built as static musl binaries in `FROM scratch` images with mimalloc. The frontend is Next.js 15 and React 19 in strict TypeScript; `examples/shop` runs on Next 16.
