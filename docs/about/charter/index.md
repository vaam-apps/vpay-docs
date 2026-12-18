---
title: Visual charter
description: The look of this site, in four short pages and three figures.
parity:
  exempt: Describes this documentation site, not vpay.
---

# Visual charter

The look of this site, taken from the design boards the owner approved. The theme in `.vitepress/theme` builds it.

- [Tokens](/about/charter/tokens): colour, type, space, radius.
- [Layouts](/about/charter/layouts): home, guide, API reference, phone.
- [Components](/about/charter/components): the parts a page is made of.
- [Rules](/about/charter/rules): what a page may and may not do.

Each page here is at most 400 tokens, counted as `ceil(chars / 4)` over the whole file. `tools/check-page-tokens.mjs` fails the build above that.
