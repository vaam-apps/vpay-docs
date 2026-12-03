---
title: The hosted checkout page
description: The payer's journey through vpay's hosted checkout page, what the page shows, and how embedded mode frames it.
status: partial
sources:
  - docs/flows/hosted-checkout.md
  - docs/flows/hosted-checkout/state-machine-and-outcomes.md
  - docs/flows/hosted-checkout/runtime-configuration.md
  - docs/flows/hosted-checkout/page-memory-and-protocols.md
  - docs/flows/hosted-checkout/not-built-and-not-proven.md
  - docs/runbooks/checkout.md
  - frontends/apps/checkout/src/lib/machine.ts
  - frontends/apps/checkout/src/components
  - frontends/apps/checkout/package.json
  - frontends/apps/checkout/app/globals.css
skills:
  - vpay-checkout
  - vpay-frontend
---

# The hosted checkout page

Part of [Hosted and embedded checkout](/checkout/hosted).

## The payer's journey

The merchant's server does the two credentialed calls; the browser sees only the
URL. MTN is a **push** rail (the payer approves on their handset); Orange is a
**redirect** rail (the payer approves on Orange's own page).

![A push rail prompts the payer's handset; a redirect rail sends the payer to the rail's own page](/images/rails.svg){.diagram}

```mermaid
sequenceDiagram
    autonumber
    participant M as Merchant server
    participant V as vpay API
    participant P as Payer browser (vpay page)
    participant R as Rail (WireMock in every test)
    M->>V: POST /v1/payment_intents
    M->>V: POST /v1/checkout/sessions (ui_mode hosted)
    V-->>M: session with url
    M-->>P: redirect to url (secret in the fragment)
    P->>V: GET /v1/browser/checkout/sessions/{id}
    V-->>P: session plus intent and its client_secret
    alt MTN MoMo (push)
        P->>V: POST /v1/browser/payment_intents/{id}/confirm with msisdn
        V->>R: submit the charge
        Note over R: prompt on the payer's handset, payer enters PIN
        loop until terminal
            P->>V: GET /v1/browser/payment_intents/{id}
        end
    else Orange Money (redirect)
        P->>V: POST /v1/browser/payment_intents/{id}/confirm
        V->>R: submit the charge, with vpay's return page as return_url
        V-->>P: next_action redirect_to_url
        P->>R: payer approves on the rail's page
        R-->>P: back to /c/{id}/return?t=...
        loop until terminal
            P->>V: GET /v1/browser/checkout/sessions/{id}/return
        end
    end
    P-->>M: payer presses Back to merchant, lands on success_url or cancel_url
    V-)M: signed webhook payment_intent.succeeded
```

::: warning The return page is not the outcome
The payer arriving at `success_url` means only that their browser was pointed
there. The merchant learns the outcome from the **signed webhook**; vpay's page
learns it from an authenticated status query. The runbook's worked example marks
an order paid from the webhook and from nothing else — see
[Webhooks](/api/webhooks).
:::

### Two credentials, and why

Secrets ride in **URL fragments, never query strings**, on vpay's pages: a
fragment is never sent to a server, never logged, and never carried across a
redirect. So the session's `client_secret` lives in the fragment and the page
reads it in JavaScript.

A fragment does not survive a rail's redirect — which is exactly what the return
page must survive. So a redirect charge is given a separate **`return_token`**
(160 bits, in the query string as `t`), which buys a read of the session and a
poll of its intent and nothing else. Because a copy of it ends up in the rail's
logs, both reads stop at `expires_at` whatever the session's status.

Every vpay-served page also sends `Referrer-Policy: no-referrer`,
`Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.

## What the page shows

`frontends/apps/checkout` keeps its logic in a pure reducer — no `fetch`, no
timer, no DOM — so every transition is a unit test. The state names below are
the reducer's own.

```mermaid
stateDiagram-v2
    [*] --> loading
    loading --> error : credentials missing (invalid link)
    loading --> refused : framed wrongly, or no rail this page can drive
    loading --> expired : session past its horizon
    loading --> outcome : session already finished
    loading --> waiting : intent already processing (a reload)
    loading --> resume_redirect : payer abandoned the rail page
    loading --> select_rail : intent offers more than one rail
    loading --> collect_msisdn : only MTN on offer
    loading --> ready_redirect : only Orange on offer
    select_rail --> collect_msisdn : MTN (push)
    select_rail --> ready_redirect : Orange (redirect)
    collect_msisdn --> confirming : confirm
    confirming --> waiting
    ready_redirect --> redirecting : confirm
    resume_redirect --> redirecting : payer presses the button
    redirecting --> [*] : the rail's own page
    waiting --> outcome : poll reaches succeeded, failed or canceled
    outcome --> forwarding : payer presses Back to merchant
    forwarding --> [*]
```

### The screens, as vpay renders them

These are screenshots of vpay's own checkout components, captured at v0.10.2
(between v0.10.2 and <Release /> the only changes under
`frontends/apps/checkout` are a Next.js patch, `^15.5.27` to `^15.5.28`, for a
security advisory, and the accessibility gate's own test file; no component
or story changed) from the
checkout app's Storybook (`frontends/apps/checkout`, story file
`checkout-screens.stories.tsx`), in headless Chrome on macOS at twice the pixel
density. The page loads no web font, so its text is drawn in the device's own
face, and the busy indicator is a shape that morphs as it turns, caught here at
its first frame. The data is the repository's test fixture: a 5
000 FCFA session for "Boutique Test", with reference
`cs_test_fixture000000000001`. It is the same set of states
`checkout-view.test.tsx` asserts against, and that vpay's Storybook
accessibility gate renders in Chromium. The "Mode test" banner is real. The page shows it whenever the session is not `livemode`. French is the default locale, and two
screens are shown in English.

<div class="shot-grid">
  <figure class="shot">
    <img src="/images/checkout/choose-rail.png" alt="Checkout page in French: a 5 000 FCFA amount card under a test-mode banner, and two buttons, MTN Mobile Money and Orange Money." loading="lazy" />
    <figcaption><code>select_rail</code>: more than one rail on offer</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/mtn-number-in-english.png" alt="Checkout page in English: MTN MoMo number field with a Cameroon example, a remember-this-number checkbox with a shared-phone warning, and a Pay FCFA 5,000 button." loading="lazy" />
    <figcaption><code>collect_msisdn</code>: the MTN number, before confirm</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/waiting-for-the-payer.png" alt="Checkout page in French headed 'Consultez votre téléphone': approve 5 000 FCFA on your handset; the page updates itself. A loading indicator." loading="lazy" />
    <figcaption><code>waiting</code>: the payer approves on their handset</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/orange-ready.png" alt="Checkout page in French for Orange Money: you will come back here once the payment is made, a remember checkbox, and a Payer 5 000 FCFA button." loading="lazy" />
    <figcaption><code>ready_redirect</code>: Orange, before the hand-off</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/redirecting-to-the-rail.png" alt="Checkout page in French headed 'Redirection vers Orange Money': you will come back here once the payment is made. A loading indicator." loading="lazy" />
    <figcaption><code>redirecting</code>: leaving for the rail's page</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/succeeded-in-english.png" alt="Checkout page in English headed 'Payment received': Boutique Test has been told you paid FCFA 5,000. One button, Back to Boutique Test." loading="lazy" />
    <figcaption><code>outcome</code>: succeeded, with one button and no timer</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/failed.png" alt="Checkout page in French headed 'Paiement non abouti': the account balance was insufficient, then what the operator answered, MTN-4001, and a Retour vers Boutique Test button." loading="lazy" />
    <figcaption><code>outcome</code>: failed, with the rail's own words under the translated reason</figcaption>
  </figure>
  <figure class="shot">
    <img src="/images/checkout/expired.png" alt="Checkout page in French headed 'Cette page de paiement a expiré': go back to Boutique Test and start again." loading="lazy" />
    <figcaption><code>expired</code>: the session is past its horizon</figcaption>
  </figure>
</div>

::: info What these screenshots are, and what they are not
They are vpay's real components, rendered with fixture state. They are **not** a
capture of a live payment. No rail answered behind them, and at <Release /> no
real payer is on record as having seen any of these screens. The checkout
components, the checkout app's manifest (which pins the UI package) and its
stylesheet are among this page's sources, so a release that changes any of them
marks the page stale and the screenshots due for a retake.
:::

A few properties worth knowing:

- **Nothing happens on a timer.** Every outcome — succeeded, failed, canceled —
  ends in one button, "Back to {merchant}". An earlier five-second auto-forward
  was removed because it took the failure reason away from a payer still reading
  it.
- **A failed outcome shows the rail's own words** where the API returned any,
  labelled as the provider's and rendered as text, under the translated
  sentence.
- **The embed check runs before the credential is read**, so a refusal cannot be
  used to probe a link.
- **The language switch does not navigate** (that would drop the fragment, which
  is the credential). The initial locale comes from `Accept-Language`, French by
  default.
- **No floating point in the money path.** `5000 XAF` is formatted by moving a
  decimal point through the integer's digits, never by `minor / 100`.
- The return page has its own smaller machine with **no confirm at all**: it
  holds no intent secret, so it polls, shows the outcome and forwards.

## Embedded mode: framing and messages

The page talks to its framer with `postMessage`, and `event.origin` is checked
on both sides against a pinned value — `'*'` appears nowhere as a target, and
the parent never posts into the frame.

| Message         | Direction      | Why                                                                                        |
| --------------- | -------------- | ------------------------------------------------------------------------------------------ |
| `vpay:resize`   | child → parent | The frame starts at `height: 0`; the page reports its height                               |
| `vpay:complete` | child → parent | `{ session, status }` — the `cs_…` id, never a secret                                      |
| `vpay:redirect` | child → parent | The frame is sandboxed without `allow-top-navigation`, so the parent navigates to the rail |

There are **two locks on framing**: the `frame-ancestors` header (computed
server-side from the merchant's `checkout_origins`, failing closed to `'none'`
four ways), and the page's own comparison of its framer against the same list.
An empty `checkout_origins` — the default — means no site may frame the page.
Origins must be spelled canonically (lower-case host, no default port) or boot
refuses them.
