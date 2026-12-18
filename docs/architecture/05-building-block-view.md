---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 5. Building block view

- **Pages** (`docs/`): the site's Markdown and the VitePress `srcDir`, one topic each, with `sources:` and `status:` frontmatter. `docs/public/` holds the images.
- **Lock** (`vpay.lock.json`): the vpay tag and vpay-skills commit the pages were verified against.
- **Site config** (`.vitepress/config.ts`): navigation, sidebar, theme seed colours. It fails the build on a link to a page that does not exist.
- **Link schemes** (`.vitepress/markdown.ts`): resolves `vpay:` links to vpay's file at the locked tag and `skill:` links to the skill at the locked commit.
- **Page chrome** (`.vitepress/theme/components/`): `PageStatus` (the status strip), `PageProvenance` (sources and skills), `Status`, `Release`, `SkillTable`, `Mermaid`.

The site reads the pages and the lock. The parity gate reads both. The lock bump writes the lock. Release notes write a page.

More: [the tools and workflows](05-tools.md).
