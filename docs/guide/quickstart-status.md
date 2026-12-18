---
title: What the demo has shown
description: What the demo, the e2e suite and real rails have shown in this release.
status: partial
sources:
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - examples/README.md
skills:
  - vpay-tooling
---

# What the demo has shown

Part of [Run it locally](/guide/quickstart).

- **`just demo` from nothing** (<Status s="partial" />): Green three times in a row on the merged Step 9 branch. A harness a person reads, not a build gate. Its pasted transcript predates the signed `/v1` of <Release />.
- **`just test-e2e`** (<Status s="built" />): Green against the compose stack; the MVP item is met. The rails are WireMock hosts.
- **A real rail** (<Status s="unproven" />): Sandboxes only, as host processes, never by the demo: over seven MTN sandbox payments succeeded on a separate `live` profile, and Notch Pay's sandbox took three test-mode payments through `notchpay`.

The Notch Pay run is in [its step 5 page](vpay:docs/status/verification/2026-10-21-notchpay-step5.md): one payment succeeded, one failed, and one Notch Pay read as `complete` for less than its amount was refused and stayed `pending`. No production rail has been called.

Full procedure, with a real run pasted: [`docs/runbooks/demo.md`](vpay:docs/runbooks/demo.md). Runnable integrations: [examples/README.md](vpay:examples/README.md). Compose files: [compose.yml](vpay:compose.yml), [compose.e2e.yml](vpay:compose.e2e.yml), [compose.demo.yml](vpay:compose.demo.yml). Also [Runbooks](/operate/runbooks).
