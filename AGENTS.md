# AGENTS.md: working in vpay-docs

The human documentation site of vpay, built with VitePress. People start at
[README.md](README.md).

## Rules

- **Never make vpay look more finished than it is.** Every claim on a page must
  be supported by vpay at the tag in `vpay.lock.json`. The rules for a page,
  its links and its diagrams are in [CONTRIBUTING.md](CONTRIBUTING.md).
- A new page goes in the sidebar in `.vitepress/config.ts`.
- No page over 2,400 words. Split a long page by topic.
- Don't bump the lock to turn a check green.

## Checks

```bash
pnpm format && pnpm verify && pnpm build
node tools/check-page-length.mjs && node tools/check-page-tokens.mjs
node --test tools/check-page-tokens.test.mjs
# tools/check-page-tokens.allow.json lists the pages still over budget; it only shrinks.
node tools/context-budget.mjs --strict
```

## Pointers

- [docs/architecture/](docs/architecture/README.md): how the site and its checks work.
