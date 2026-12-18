---
title: The checkout screens, part two
description: Redirecting, succeeded, failed and expired.
status: partial
sources:
  - docs/flows/hosted-checkout/state-machine-and-outcomes.md
skills:
  - vpay-checkout
---

# The checkout screens, part two

Part of [the hosted page](/checkout/hosted-page). Continues [the hand-off](/checkout/hosted-page-screens-handoff).

<div class="shot-grid">
  <figure class="shot">
    <img src="/images/checkout/redirecting-to-the-rail.png" alt="Checkout page in French headed 'Redirection vers Orange Money'. A loading indicator." loading="lazy" />
    <figcaption><code>redirecting</code>: leaving for the rail</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/succeeded-in-english.png" alt="Checkout page in English headed 'Payment received', with one button, Back to Boutique Test." loading="lazy" />
    <figcaption><code>outcome</code>: succeeded, one button, no timer</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/failed.png" alt="Checkout page in French headed 'Paiement non abouti': insufficient balance, then the operator's answer MTN-4001, and a Retour vers Boutique Test button." loading="lazy" />
    <figcaption><code>outcome</code>: failed, with the rail's words</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/expired.png" alt="Checkout page in French headed 'Cette page de paiement a expiré'." loading="lazy" />
    <figcaption><code>expired</code>: past its horizon</figcaption>
  </figure>
</div>
