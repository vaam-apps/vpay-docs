---
title: Layouts
description: The four arrangements a page can take, and what each one is for.
parity:
  exempt: Describes this documentation site, not vpay.
---

# Layouts

![Wireframes of the four layouts: home, guide with three columns, API reference with a sticky example column, and the phone with its TOC bar and nav sheet.](/images/charter/layouts.svg){.diagram}

- **Home** (`layout: home`): a spec-sheet panel, four roads, one figure, the status table. Datasheet look, nowhere else.
- **Guide** (default): nav tree, the page, "on this page". The page is at most 760 px wide.
- **API reference** (`layout: api`): prose and parameters on the left, a sticky Request and Response column on the right (456 px). Below 1100 px the column joins the text.
- **Phone** (under 960 px): a TOC dropdown under the top bar, and the nav tree as a bottom sheet with search, sections and version.

Front matter picks the layout. Nothing else does.
