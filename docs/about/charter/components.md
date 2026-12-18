---
title: Components
description: The parts a docs page is built from, and where each one comes from.
parity:
  exempt: Describes this documentation site, not vpay.
---

# Components

![The code block: a title, language tabs, a copy button, then the code on a dark ground.](/images/charter/code-block.svg){.diagram}

- **Top bar:** logo, sections, search with ⌘K, version switcher, GitHub, light and dark.
- **Breadcrumbs:** group, parents, page. Built from the sidebar.
- **Numbered steps:** `steps: true` counts the page's h2s.
- **Code block:** a `::: code-group Title` of fences, one tab per language, one copy button.
- **Callouts:** `::: warning` is amber, `::: info` is plain.
- **State strip:** an SVG of statuses, solid for the path, dashed for the rest.
- **Parameters:** `<VdParam>` rows, with `<VdEndpoint>` for the method pill.
- **Prev and next, "Was this helpful?", "Edit this page", "Copy as Markdown":** every docs page. Nothing is sent from the feedback buttons.
