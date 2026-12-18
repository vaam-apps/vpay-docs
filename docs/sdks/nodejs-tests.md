---
title: "Node.js SDK: what its tests talk to"
description: The difference between the SDK encoding the right bytes and working against vpay.
status: partial
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# What its tests talk to

Part of [Node.js SDK](/sdks/nodejs).

Be precise about this, because it is the difference between "the SDK encodes the right bytes" and "the SDK works against vpay".

- **Almost every test in `sdks/nodejs` runs against a `node:http` server the test starts**: a real socket and real bytes on the wire, but a stub answering, not vpay. That covers every resource method's path and body, errors and webhooks.
- What a signature and an answer bind is checked by `sealer.test.ts` against a verifier built from cratestack's own server envelope, not from the SDK's sealing code; 218 cases in nine files in all.
- **Two live suites drive a real `vpay-server`**: `src/invoices.live.test.ts` and `src/refunds.live.test.ts`, run by `pnpm test:live` (a separate vitest project), brought up locally by `just sdk-live` and run by CI's `e2e` job against the compose stack. They fail rather than skip when no stack answers.
- The rails behind that stack are WireMock. The change that made the SDK seal did not run them where it was written; CI's `e2e` job is their evidence.

More: [examples and sandbox runs](/sdks/nodejs-tests-sandbox).
