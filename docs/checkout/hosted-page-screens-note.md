---
title: What the checkout screenshots are
description: Fixture renders in headless Chrome, not captures of a live payment.
status: partial
sources:
  - frontends/apps/checkout/package.json
  - frontends/apps/checkout/app/globals.css
skills:
  - vpay-checkout
---

# What the checkout screenshots are

Part of [the hosted page](/checkout/hosted-page). They were captured at v0.10.2 in headless Chrome on macOS at twice the pixel density. Between v0.10.2 and <Release /> the only changes under `frontends/apps/checkout` are a Next.js patch (`^15.5.27` to `^15.5.28`, for a security advisory) and the accessibility gate's own test file. No component or story changed. The page loads no web font, so its text uses the device's face, and the busy indicator morphs as it turns, caught at its first frame. The data is the repository's test fixture, the same states `checkout-view.test.tsx` asserts and vpay's Storybook accessibility gate renders in Chromium. Two screens are shown in English.

::: info What these are, and are not
They are vpay's real components rendered with fixture state, **not** a capture of a live payment. No rail answered behind them, and at <Release /> no real payer is on record as having seen any of them. The checkout components, the app manifest (which pins the UI package) and its stylesheet are among this page's sources, so a release changing any of them marks the page stale and the screenshots due for a retake.
:::
