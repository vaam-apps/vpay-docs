---
title: Rules
description: What a page of this site may and may not do.
parity:
  exempt: Describes this documentation site, not vpay.
---

# Rules

1. **Datasheet for the front door only.** The home page and landing pages use the spec-sheet look. A docs page is plain and functional.
2. **At most 400 tokens of prose and tables a page,** counted as `ceil(chars / 4)`. Code samples don't count, but a page holds at most one code sample (one code group) per step. An API page may hold one Request and one Response group. Longer topics split. Older pages keep the 2,400-word cap.
3. **Figures are SVG,** hand written, with a `<title>` and `<desc>`, in `docs/public/images`. Not Mermaid on a new page.
4. **Real names only.** The five PaymentIntent statuses, real routes, real SDK calls. If vpay at the locked tag does not have it, the page does not show it.
5. **Never look more finished.** Every page carries its status and the release it was checked against.
6. **No tracking.** Search, feedback and copy run in the browser.
7. **Both modes.** Check a new component in light and dark, and at 390 px.
