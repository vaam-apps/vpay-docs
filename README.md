# vpay-docs

Human documentation for [vpay](https://github.com/vaam-apps/vpay), a
Stripe-shaped payment gateway for Cameroon mobile money rails. Built with
[VitePress](https://vitepress.dev) and published to GitHub Pages at
**[vpay-oss.vaam.store](https://vpay-oss.vaam.store)**.

> **vpay is in live testing, not generally available.** It is no longer a
> scaffold: its maintainers are testing it for live use on some clusters (the
> owner's statement, 2026-10-21). What it has proven is still narrower than
> that, feature by feature. These pages say so on every page that matters,
> because it is the most important thing a reader has to know, and the easiest
> thing for docs to quietly contradict.

## Install

```bash
git clone https://github.com/vaam-apps/vpay-docs && cd vpay-docs
git clone https://github.com/vaam-apps/vpay ../vpay
git -C ../vpay checkout "$(node -p 'require("./vpay.lock.json").vpay.tag')"
git clone https://github.com/vaam-apps/vpay-skills ../vpay-skills
pnpm install
```

`VPAY_REPO` and `VPAY_SKILLS_REPO` override the `../vpay` and `../vpay-skills`
defaults.

## Use it

```bash
pnpm dev          # http://localhost:5173/
pnpm verify       # the parity gate
pnpm build        # what CI builds; needs ../vpay for the release notes
```

## How it works

- [Architecture](docs/architecture/README.md): the arc42 of this site, its
  three tiers and the loop that keeps every page true of one vpay release.
- [How these docs stay current](docs/about/parity.md): the same loop for
  readers, with a diagram.

## Contributing · Licence

[CONTRIBUTING.md](CONTRIBUTING.md) covers page frontmatter, links, diagrams and
bumping the lock. Apache-2.0, the same as vpay. See [LICENSE](LICENSE).
