---
title: Notch Pay signatures verified offline
description: Four real deliveries verified, none through a running vpay.
status: partial
sources:
  - docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md
skills:
  - vpay-notchpay
---

# Notch Pay signatures verified offline

Part of [webhook signatures](/rails/notchpay-signatures). On 2026-10-24 a capture endpoint registered in Notch Pay's dashboard recorded four signed payment webhooks ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)). Each `x-notch-signature` is 64 lower-case hex characters, the HMAC-SHA256 of the **raw body** under the Hash Key. It matched on all four. An HMAC over a `JSON.stringify` of the parsed body matched none, because Notch Pay escapes `/` as `\/` and a re-serialisation writes a bare `/`. So the Node example in Notch Pay's guide, which signs `JSON.stringify(req.body)`, would refuse genuine webhooks. vpay's check, over the bytes the route received, does not.

Handed the recorded bodies and headers, the adapter's `verify_callback` answered `Verified` for all four under the real Hash Key and `Invalid` under the test suite's secret. **None went through a running vpay's route.** The signature carries no timestamp, so a captured genuine webhook verifies again. All it can do is pull that charge's poll forward.
