---
title: The checkout screens, part one
description: Screenshots of vpay's own components with fixture state.
status: partial
sources:
  - frontends/apps/checkout/src/components
skills:
  - vpay-checkout
---

# The checkout screens, part one

Part of [the hosted page](/checkout/hosted-page). Screenshots of vpay's checkout components at v0.10.2, from the story `checkout-screens.stories.tsx`: a 5 000 FCFA fixture session for "Boutique Test". The "Mode test" banner shows whenever the session is not `livemode`. French is the default. [What these are](/checkout/hosted-page-screens-note).

<div class="shot-grid">
  <figure class="shot">
    <img src="/images/checkout/choose-rail.png" alt="Checkout page in French: a 5 000 FCFA amount card and two buttons, MTN Mobile Money and Orange Money." loading="lazy" />
    <figcaption><code>select_rail</code>: more than one rail</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/mtn-number-in-english.png" alt="Checkout page in English: MTN MoMo number field and a Pay FCFA 5,000 button." loading="lazy" />
    <figcaption><code>collect_msisdn</code></figcaption>
  </figure>
</div>
