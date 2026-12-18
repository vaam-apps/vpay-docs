---
title: "Node.js SDK: usage"
description: Creating and confirming a PaymentIntent on a push rail and a redirect rail.
status: built
sources:
  - sdks/nodejs
  - examples/merchant-node
skills:
  - vpay-sdks
---

# Usage

Part of [Node.js SDK](/sdks/nodejs).

From the package README. Amounts are integer minor units; XAF is zero-decimal, so `5000` is 5,000 FCFA ([Money](/payments/money)).

```ts
import { readFileSync } from "node:fs";
import { VpayClient } from "@vaam-apps/vpay-sdk";

const vpay = new VpayClient({
  baseUrl: "https://api.vpay.example",
  clientId: "merchant_a", // kept for logs; vpay finds you by your key
  // Your Ed25519 seed (32 bytes, unpadded base64url; `cargo xtask
  // gen-envelope-key` writes one), a PKCS#8 PEM or a crypto.KeyObject.
  privateKey: readFileSync("./merchant_a.seed", "utf8"),
  // vpay's two response keys, which it logs at boot: the one it signs with
  // now and the one it will after the next rotation.
  serverKeys: {
    current: readFileSync("./vpay-current.pub", "utf8").trim(),
    next: readFileSync("./vpay-next.pub", "utf8").trim(),
  },
});

const intent = await vpay.paymentIntents.create(
  {
    amount: 5000, // 5,000 FCFA — XAF is zero-decimal, see docs/flows/money.md
    currency: "xaf",
    payment_method_types: ["mtn_momo"],
    metadata: { order_id: "1234" },
  },
  { idempotencyKey: "order_1234_attempt_1" },
);

const confirmed = await vpay.paymentIntents.confirm(intent.id, {
  payment_method_data: {
    type: "mtn_momo",
    mtn_momo: { msisdn: "237670000000" },
  },
});

// `processing` means NOT YET. Wait for a payment_intent.succeeded webhook,
// or poll retrieve(). There is no `failed` status — see payment-lifecycle.md.
console.log(confirmed.status);

// Orange Money is a redirect rail:
const redirectConfirm = await vpay.paymentIntents.confirm(intent.id, {
  payment_method_data: { type: "orange_money" },
  return_url: "https://shop.example/return",
});
if (redirectConfirm.next_action?.type === "redirect_to_url") {
  // redirect the payer's browser to redirectConfirm.next_action.redirect_to_url.url
}
```

A push rail (MTN) moves the intent to `processing` while the payer approves on their handset. A redirect rail (Orange) answers `requires_action` with a URL to send the payer to ([Payment lifecycle](/payments/lifecycle)).

The client also exposes `refunds`, `events.list`, `checkout.sessions`, `customers`, `invoices`, `invoiceItems`, `accountHolders` and `balance`; the package README covers each.
