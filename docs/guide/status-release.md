---
title: Status in this release
description: The headline parts, and what each has shown.
status: partial
sources:
  - docs/status/verification/2026-10-23-webhook-signatures.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
  - docs/status/verification/2026-10-24-refund-by-method-type.md
skills:
  - vpay-docs-status
---

# Status in this release

Part of [What works today](/guide/status). More: [routing and callbacks](/guide/status-release-routing).

- **Taking a real payment** (<Status s="not-built" />): `docs/status.md` records no real payment: no real payer prompted, no money moved.
- **End to end against stub rails** (<Status s="partial" />): `just demo` settles six payments on both rails and `just test-e2e` is green. The demo transcript predates the signed `/v1`.
- **The signed `/v1`** (<Status s="partial" />): Proven against a real router and Postgres, and by both SDKs against the real layer. No real merchant or sandbox run has used it ([Signed requests](/api/signed-requests)).
- **MTN sandbox charge** (<Status s="partial" />): Over seven payments succeeded on 2026-09-15.
- **Notch Pay sandbox charge** (<Status s="partial" />): Six test-mode payments on 2026-10-21 and 22: two succeeded, three failed with the mapped code, one read as paid short stayed `pending`.
