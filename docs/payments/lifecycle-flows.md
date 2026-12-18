---
title: Two flow shapes
description: Push and redirect, chosen by the ProviderFlow capability.
status: built
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# Two flow shapes

Part of [Payment lifecycle](/payments/lifecycle). The core never branches on a rail's name, only on the capability `ProviderFlow`: **push** or **redirect**. MTN MoMo and [Notch Pay](/rails/notchpay) are push rails. Orange Money is the redirect rail.

![A push rail (MTN MoMo) prompts the payer's handset and the intent goes processing; a redirect rail (Orange Money) sends the payer to the rail's page and the intent goes requires_action](/images/rails.svg){.diagram}

- **Push** (MTN MoMo). The payer gets a prompt on their handset and enters a PIN. vpay holds the payer identifier, an input to submit. Submit returns an acknowledgement with no id. After `confirm` the intent is `processing`. The payer can act before vpay persists: **yes**.
- **Redirect** (Orange Money). The payer is redirected to the rail's hosted page and enters an OTP from USSD. The rail holds the identifier, and vpay may never learn it. Submit returns a `pay_token` and a URL. After `confirm` the intent is `requires_action`. The payer can act before vpay persists: **no**.

That last point is why [crash safety](/payments/crash-safety) has two halves: when vpay must have written things down differs per shape.
