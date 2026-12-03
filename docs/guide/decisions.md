---
title: Architecture decisions
description:
  Every architecture decision record in this vpay release, one plain sentence
  each, grouped by theme, with the ones that are superseded, proposed or not yet
  built marked as such.
status: partial
sources:
  - docs/adr/0001-record-architecture-decisions.md
  - docs/adr/0002-provider-port.md
  - docs/adr/0003-yaml-configuration.md
  - docs/adr/0004-musl-mimalloc.md
  - docs/adr/0005-rustls-only.md
  - docs/adr/0006-no-mocks-in-main-processes.md
  - docs/adr/0007-lint-policy.md
  - docs/adr/0008-dashboard-scope.md
  - docs/adr/0009-dashboard-oidc-provider.md
  - docs/adr/0010-merchant-auth-private-key-jwt.md
  - docs/adr/0011-error-modelling.md
  - docs/adr/0012-rail-configuration-requirements-in-config.md
  - docs/adr/0013-database-backups-and-retention.md
  - docs/adr/0014-builder-host-musl-triple.md
  - docs/adr/0015-sdk-parity.md
  - docs/adr/0016-engineering-standards.md
  - docs/adr/0017-staff-authentication.md
  - docs/adr/0018-cross-tenant-admin-reads.md
  - docs/adr/0019-credential-model.md
  - docs/adr/0020-privacy-controls-and-evidence.md
  - docs/adr/0021-flutter-checkout-plugin.md
  - docs/adr/0022-surface-isolation-and-independent-scaling.md
  - docs/adr/0023-tauri-checkout-plugin.md
  - docs/adr/0024-customer-filters-and-manual-payments.md
  - docs/adr/0025-session-customer-onto-intent.md
  - docs/adr/0026-the-database-clock-schedules-jobs.md
  - docs/adr/0027-erasure-reaches-through-checkout-sessions.md
  - docs/adr/0028-a-spent-jti-outlives-the-validators-leeway.md
  - docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
  - docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/adr/0033-mcp-is-the-primary-agent-surface.md
  - docs/adr/0034-security-asset-and-control-evidence-inventory.md
  - docs/adr/0035-v1-is-a-signed-message-not-a-token.md
  - docs/adr/0036-the-console-is-a-signed-message-under-a-paired-key.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-23-two-step-submit.md
  - docs/status/verification/2026-10-23-needs-reconciliation.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/rfc/0008-payment-method-routing.md
  - docs/flows/README.md
  - AGENTS.md
skills:
  - vpay-conventions
  - vpay
---

# Architecture decisions

vpay records every architecturally significant choice as a numbered
**architecture decision record** (ADR) in
[`docs/adr/`](vpay:docs/adr/0001-record-architecture-decisions.md). An ADR
records a decision that has been _taken_. It describes neither the process that
follows from it (that is a flow document) nor the code that implements it (that
is a reference page). <Release /> carries 37 ADRs, 0001 to 0037. This page gives each
one a single sentence. Read the ADR itself for the context, the alternatives
that were rejected and the consequences.

::: info ADRs are immutable
Once an ADR is accepted, it is never edited to change what it decided. To change
a decision, a new ADR supersedes it, in whole or in part, and the old one says
so in its status line. Where the implementation differs from the decision, vpay
adds a **dated addendum** or amendment instead of rewriting the decision. 0004
and 0008 carry addenda of that kind; 0010 and 0011 carry amendments. When a later
ADR changes an accepted one, the older ADR's status line gets a dated note
pointing at it: 0009, 0017 and 0019 point at 0030, and 0029 points at 0031.
In <Release /> 0010 points at 0035, 0008, 0017 and 0030 at 0036, and 0035 at
0037; 0030's line also records its restoration under 0037.
:::

```mermaid
flowchart LR
    ADR["37 ADRs"] --> A["Architecture<br/>0002, 0003, 0012, 0022,<br/>0029, 0031, 0032, 0033"]
    ADR --> S["Security and auth<br/>0005, 0009, 0010, 0017, 0018, 0019,<br/>0020, 0028, 0030, 0034, 0035, 0036, 0037"]
    ADR --> C["Customers and invoices<br/>0024, 0025, 0027"]
    ADR --> O["Operations and build<br/>0004, 0013, 0014, 0026"]
    ADR --> F["Frontend and SDKs<br/>0008, 0015, 0021, 0023"]
    ADR --> E["Engineering standards<br/>0001, 0006, 0007, 0011, 0016"]
```

This page continues on [Architecture decisions by area](/guide/decisions-by-area).

## How the decisions relate

Several ADRs refine earlier ones. This is how the chain of supersession and
extension looks at <Release />:

```mermaid
flowchart LR
    A4["0004 musl + mimalloc"] -->|"architecture superseded by"| A14["0014 host musl triple"]
    A8["0008 dashboard scope"] -->|"mechanism"| A9["0009 vpay is its own OP"]
    A9 -->|"/v1 scope boundary superseded by"| A10["0010 private_key_jwt"]
    A9 -->|"audience half superseded by"| A17["0017 staff sign-in"]
    A17 -->|"extended by"| A18["0018 admin reads"]
    A17 -->|"decision 1 amended by"| A19["0019 credentials"]
    A9 -->|"human step amended by"| A30["0030 staff SSO"]
    A17 -->|"decision 1 amended by"| A30
    A19 -->|"R1 (oidc), R2–R4 taken in"| A30
    A2["0002 provider port"] -->|"narrowed, interim"| A12["0012 rail config keys"]
    A2 -->|"extended by"| A32["0032 two-step submit"]
    A29["0029 card and bank adapters"] -->|"rule 3 amended by"| A31["0031 server-side status key"]
    A24["0024 customer filters,<br/>manual payments"] -->|"question 3 answered by"| A25["0025 session customer<br/>onto intent"]
    A25 -->|"open question answered by"| A27["0027 erasure through sessions"]
    A26["0026 database clock"] -->|"D8 concluded by"| A28["0028 spent jti horizon"]
    A11["0011 error modelling"] -->|"restated in"| A16["0016 six standards"]
    A8 -->|"extended by, proposed"| A22["0022 surface isolation"]
    A22 -->|"extended by, proposed"| A33["0033 MCP surface"]
    A10 -->|"superseded for /v1 by"| A35["0035 signed /v1"]
    A35 -->|"superseded in part by"| A37["0037 auth.methods"]
    A17 -->|"superseded by"| A36["0036 console keys"]
    A30 -->|"superseded by"| A36
    A8 -->|"credential superseded by"| A36
    A37 -->|"restores 0017's and 0030's sign-in beside"| A36
    A21["0021 Flutter checkout plugin"] -->|"extended by, proposed"| A23["0023 Tauri checkout plugin"]
```

## Status in this release

Most ADRs describe decisions that are in force. The ones below are where the
decision and the code do not match yet, and the ADR says so itself:

| Decision                              | Status                   | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0008: dashboard per-record writes     | <Status s="not-built" /> | The 2026-09-20 addendum says `/dash/v1` mounts reads only, and the writes are designed but unbuilt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0029: card and bank adapters, routing | <Status s="partial" />   | _Accepted in part_: D14–D16 still need the maintainer's confirmation. Built on 2026-10-23: method types (D6), the parts of the candidate filter that need no new capability (D7), the recorded decision (D10) and a router that scores with one provisional component, a configured weight. Not built: the fee component (no fee schedule exists), card and bank adapters, the `pm_…` object. D10 was amended on 2026-10-24: since v0.14.0 a decision's outcome, the method type and the rail, is on the `/v1` intent as `payment_method_details`, and the decision record still is not. Neither SDK can send a method-type confirm |
| 0031: server-side status key          | <Status s="partial" />   | The `notchpay` adapter it admits has met Notch Pay's sandbox only: six test-mode payments, two succeeded, three failed with the mapped code, and one read as paid short was never counted as a success. Production is untried, no Notch Pay webhook has ever been received, the sandbox answered `403` to a refund, and the written question to Notch Pay stays unanswered                                                                                                                                                                                                                                                          |
| 0032: two-step submit                 | <Status s="partial" />   | _Accepted_ on 2026-10-23. It is built for `notchpay` and proven against WireMock and a real Postgres. Notch Pay's sandbox answered the two calls as the design needs when a probe made them (an initialized payment stayed `pending` for at least an hour and a process sent 300 s later completed it), but **vpay itself has never run the split against Notch Pay**                                                                                                                                                                                                                                                               |
| 0013: backups, PITR, retention        | <Status s="not-built" /> | The status is _Proposed_. No backup, restore or drill has ever happened                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0022: surface isolation               | <Status s="partial" />   | The status is _Proposed_, pending maintainer acceptance, with three decisions deliberately left open                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0023: Tauri checkout plugin           | <Status s="partial" />   | The status is _Proposed_: its seven decisions were taken by the implementing agent, and four questions are left to the maintainer. The plugin it describes exists — see [Tauri checkout](/checkout/tauri)                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 0033: MCP surface                     | <Status s="partial" />   | The status is _Proposed_. Built: the merchant endpoint, nine tools and the `verify-mcp-parity` gate. Not built: tools for 28 `/v1` routes, resources, the staff endpoint, a chart workload; no real MCP client has called it. See [MCP for agents](/api/mcp)                                                                                                                                                                                                                                                                                                                                                                        |
| 0036: console keys                    | <Status s="partial" />   | The server side is built and proven against a real Postgres. The dashboard application cannot hold or sign with a key (VP-6b), and vaam's pairing side is not built                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0037: auth methods                    | <Status s="partial" />   | Built and proven by unit, fixture and router tests; the token round trip against real tables is CI's. The SDKs have no token mode                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0034: security inventory              | <Status s="partial" />   | The status is _Proposed_, not yet accepted. What it decides is built: the inventory, its reference page, and its gate, `verify-security-inventory`, the sixteenth in `just verify`. The gate checks that the inventory and the code agree. It does not judge whether a control is adequate. On this release it counts 15 controls and 7 gaps                                                                                                                                                                                                                                                                                        |
| 0012: rail config keys                | <Status s="partial" />   | An interim exception to 0002 until the port grows a `required_settings()`-style hook                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

Each ADR's own status line is authoritative. The directory is
[`docs/adr/`](vpay:docs/adr/0001-record-architecture-decisions.md).

## Go deeper

- [ADR-0001](vpay:docs/adr/0001-record-architecture-decisions.md): why vpay
  records decisions at all
- [ADR-0016](vpay:docs/adr/0016-engineering-standards.md): the standards every
  change applies, and which gate enforces each
- [docs/flows/README.md](vpay:docs/flows/README.md): how ADRs, flows and
  reference pages divide the work
- [AGENTS.md](vpay:AGENTS.md) § Architecture rules: the rules these ADRs
  produce, in one place
- Agents applying the standards should load
  [vpay-conventions](skill:vpay-conventions).
