---
title: Properties of the checkout page
description: No timers, the rail's own words, and no floating point.
status: built
sources:
  - docs/flows/hosted-checkout/state-machine-and-outcomes.md
skills:
  - vpay-checkout
---

# Properties of the checkout page

Part of [the hosted page](/checkout/hosted-page).

- **Nothing happens on a timer.** Every outcome (succeeded, failed, canceled) ends in one button, "Back to {merchant}". An earlier five-second auto-forward was removed because it took the failure reason away from a payer still reading it.
- **A failed outcome shows the rail's own words** where the API returned any, labelled as the provider's and rendered as text, under the translated sentence.
- **The embed check runs before the credential is read**, so a refusal cannot probe a link.
- **The language switch does not navigate**, since that would drop the fragment, the credential. The initial locale comes from `Accept-Language`, French by default.
- **No floating point in the money path.** `5000 XAF` is formatted by moving a decimal point through the integer's digits, never `minor / 100`.
- The return page has its own smaller machine with **no confirm**: it holds no intent secret, so it polls, shows the outcome and forwards.
