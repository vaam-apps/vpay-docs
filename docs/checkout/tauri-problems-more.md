---
title: "Tauri checkout: what can go wrong, the rest"
description: A hung start, plain HTTP, Chrome's first run and a cut .env.local.
status: partial
sources:
  - docs/flows/tauri-checkout.md
skills:
  - vpay-sdks
---

# What can go wrong, the rest

Part of [What can go wrong](/checkout/tauri-problems).

- **A host that resolves `show` and then never reports anything hangs `start`.** There is no stream-done signal on that seam. Named, not fixed.
- **Plain HTTP.** The constructor throws on an `http://` base URL unless you pass `allowInsecureBaseUrl: true`, for the demo stack only.
- **Chrome's first-run screen** on a fresh Android image can appear instead of the page. The payment never reaches vpay; force-stopping Chrome there answered `pending`, which is correct.
- **An unquoted `VITE_VPAY_SESSION_URL`** in the example app's `.env.local` is cut at the `#` by vite's dotenv parser, silently dropping the session secret. Quote it.
