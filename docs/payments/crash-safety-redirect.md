---
title: Redirect rails persist the token before redirect
description: Orange Money's payer cannot act until vpay hands over a URL.
status: unproven
sources:
  - docs/flows/crash-safety.md
skills:
  - vpay-reconciler
---

# Redirect rails (Orange Money): persist the token before redirect

Part of [Crash safety](/payments/crash-safety). The ordering is reversed, and safe because the payer cannot act until vpay hands them a URL.

![Redirect rail: commit, then redirect](/images/payments-crash-safety-redirect.svg){.diagram}

1. Commit the charge `submitting` with `order_id`, `return_url` and the `poll_charge` job.
2. `POST /webpayment`. A crash here is harmless: the payer never got a URL, so no payment can exist.
3. Orange returns a `pay_token` and `payment_url`. Commit them on the charge, now `submitted`. **That commit gates the redirect.**
4. Answer `200` with `next_action.redirect_to_url` built from the committed row.

**If the submit response is lost, no payment can have occurred.** That `order_id` is dead: the worker fails the charge with `provider_unavailable` and the merchant creates a new PaymentIntent. It does so without asking the rail, because Orange's `transactionstatus` needs the `pay_token`, which was in the lost response.

More: [why Orange is integrable](/payments/crash-safety-redirect-why).
