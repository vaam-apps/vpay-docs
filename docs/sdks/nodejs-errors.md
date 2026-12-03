---
title: "Node.js SDK: errors, webhooks and tests"
description: The Node.js SDK's errors, webhook verification, use with the official Stripe SDK, and what its tests talk to.
status: partial
sources:
  - sdks/nodejs
  - examples/merchant-node
  - examples/merchant-stripe-node
  - docs/sdks/parity.md
skills:
  - vpay-sdks
  - vpay-merchant-api
---

# Node.js SDK: errors, webhooks and tests

Part of [Node.js SDK](/sdks/nodejs).

## Errors

Every error extends `VpayError`. Branch on the subclass, then on `code`:

| Class                         | When                                                                              |
| ----------------------------- | --------------------------------------------------------------------------------- |
| `VpayApiError`                | A non-2xx from a `/v1` route — `status`, `type`, `code`, `message`, `param`       |
| `VpayUnsignedResponseError`   | vpay refused the call before handling it: the answer is not sealed. Never retried |
| `VpayUnverifiedResponseError` | The answer claims to be sealed and does not verify under `serverKeys`             |
| `VpayUnexpectedResponseError` | A verified answer that is not the shape the SDK expects                           |
| `VpayTransportError`          | DNS, TLS, refused connection, timeout                                             |
| `VpayConfigError`             | Misconfiguration, caught at construction where possible                           |
| `VpayInvalidParamsError`      | A parameter the SDK refuses to send, caught before anything is sent               |
| `WebhookSignatureError`       | `verifyWebhook` rejected a delivery                                               |

Two idempotency errors share status `400` and type `idempotency_error` and mean
opposite things: `idempotency_key_in_flight` (wait and resend the same call) and
`idempotency_key_in_use` (the key was used with a different body — a bug).

`VpayInvalidParamsError` is the SDK saying no before anything leaves your
process: nothing is signed and no request is built. `sdks/rust`'s
`Error::InvalidParams` is its twin. It carries `param`, the parameter's wire
name — `amount`, `unit_amount`, `id`, `success_url`, or a nested form path such
as `metadata[order_id]` — and its message reads
`invalid request parameter {param}: {detail}`. It is thrown for:

- an amount outside `0..=2^53-1`;
- a value the form encoder cannot put on the wire exactly: a number that is not
  a safe integer, a `Date`, a `Map` or a class instance;
- a `success_url` or `cancel_url` beside `outOfBand` on `invoices.pay`;
- an empty or all-dots `id` on any of the twenty-one methods that put one in
  the path. `""`, `.`, `..` or a longer run of dots is refused before any
  request, with one fixed message that never quotes the id. Those ids would
  otherwise be sent, and `fetch`'s URL parser resolves them before the request
  leaves, so `customers.del("..")` would be a `DELETE /v1/`.

It extends `VpayError`, so the one catch-all, `instanceof VpayError`, catches it
with the rest. **It is not a `TypeError`.** Through v0.9.1 these refusals were
bare `TypeError`s; since v0.10.0, code that tests `instanceof TypeError` for
them no longer matches, and cannot be made to — a class has one superclass, and
making `VpayError` a `TypeError` would make a network failure one too. Test
`instanceof VpayInvalidParamsError` instead. No signature changed, and nothing
that was sent before is refused now. See [Errors](/payments/errors).

## Webhook verification

Verify the **raw** request body — a parsed and re-serialised body breaks the
HMAC. Delivery is at-least-once and unordered, so dedupe on `event.id`. Trimmed
from the README's example:

```ts
import { verifyWebhook, WebhookSignatureError } from "@vaam-apps/vpay-sdk";

let event;
try {
  // The RAW request body must be used — parsing and re-stringifying it
  // breaks the HMAC. Do not run a body-parsing middleware before this.
  event = verifyWebhook({
    rawBody: raw,
    signatureHeader: header,
    secret: webhookSecret,
  });
} catch (err) {
  if (err instanceof WebhookSignatureError) {
    res.writeHead(400).end("bad signature");
    return;
  }
  throw err;
}
```

It accepts any matching `v1=` during a secret rotation and rejects a timestamp
more than five minutes from your clock. See [Webhooks](/api/webhooks).

## Using the official Stripe SDK

If you already have code written against `stripe`, `@vaam-apps/vpay-sdk/stripe`
exports `createStripeHttpClient`, a stripe-node `httpClient` that seals each
request and opens each answer. An `authenticator` can only add a header, and the
signature is the body, so the authenticator of earlier releases
(`createStripeAuthenticator`) is deleted. `stripe` is an optional peer
dependency:

```js
import { readFileSync } from "node:fs";
import Stripe from "stripe";
import { createStripeHttpClient } from "@vaam-apps/vpay-sdk/stripe";

const stripe = new Stripe("unused-placeholder", {
  httpClient: createStripeHttpClient({
    baseUrl: "http://localhost:8080",
    clientId: "acme-cameroon",
    privateKey: readFileSync("./merchant.seed", "utf8"),
    serverKeys: { current: CURRENT_PUB, next: NEXT_PUB },
  }),
  host: "localhost",
  port: "8080",
  protocol: "http",
  maxNetworkRetries: 0,
  timeout: 30_000,
  telemetry: false,
});
```

`host`, `port` and `protocol` are not optional: the client refuses to seal a
request addressed anywhere but `baseUrl`, so a message signed for vpay is never
sent to `api.stripe.com`. The placeholder key is never sent. A refusal comes
back once, as a Stripe error that stripe-node will not retry.
`examples/merchant-stripe-node` runs this against the compose stack. What does
and does not port is on [Stripe compatibility](/sdks/stripe) and
[Stripe-shaped API](/api/stripe-compat).

## What its tests talk to

Be precise about this, because it is the difference between "the SDK encodes the
right bytes" and "the SDK works against vpay".

- **Almost every test in `sdks/nodejs` runs against a `node:http` server the
  test starts** — a real socket and real bytes on the wire, but a stub
  answering, not vpay. That covers every resource method's path and body,
  errors and webhooks. What a signature and an answer bind is checked by
  `sealer.test.ts` against a verifier built from cratestack's own server
  envelope, not from the SDK's sealing code; 218 cases in nine files in all.
- **Two live suites drive a real `vpay-server`**: `src/invoices.live.test.ts`
  and `src/refunds.live.test.ts`, run by `pnpm test:live` (a separate vitest
  project), brought up locally by `just sdk-live` and run by CI's `e2e` job
  against the compose stack. They fail rather than skip when no stack answers.
  The rails behind that stack are WireMock. The change that made the SDK seal
  did not run them where it was written; CI's `e2e` job is their evidence.
- **`sdks/stripe-compat`** drives the official `stripe` package through this
  SDK's `httpClient` against a live compose stack, in CI's `e2e` job.
- **`examples/merchant-node`** is written against a hypothetical
  `api.vpay.example`, and no gate runs it against a stack. Since v0.9.0 its
  rail, number, amount and order come from environment variables, so vpay's
  Notch Pay sandbox runbook can use it for test-mode payments through vpay.
- **Real sandbox evidence:** over seven MTN sandbox payments succeeded on
  2026-09-15. A documented sandbox run minted a payment with
  `examples/checkout-browser/mint.mjs` through this SDK
  ([live sandbox test](/operate/runbooks-self-hosted#live-sandbox-test)). On 2026-10-21
  Part B of the Notch Pay runbook ran `examples/merchant-node` three times
  against a local `vpay-server`, worker and Postgres whose `notchpay` adapter
  called Notch Pay's real sandbox
  ([Notch Pay sandbox runbook](/operate/runbooks-self-hosted#test-notch-pay-against-its-sandbox)):
  one payment succeeded, one failed, and one that Notch Pay read as complete for
  less than its amount stayed `pending`. Test keys, no production, no real
  payer on record, and no webhook from Notch Pay.
