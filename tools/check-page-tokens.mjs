#!/usr/bin/env node
// Token budget for the visual charter pages: at most 400 tokens a page,
// counted as ceil(chars / 4) over the whole file, front matter included.
// Node standard library only.
//
//   node tools/check-page-tokens.mjs [--max N] [FILE...]
//
// FILE defaults to every Markdown page in docs/about/charter/. Exits 1 and
// names a page that is over.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const i = args.indexOf("--max");
const max = i >= 0 ? Number(args[i + 1]) : 400;
const given = args.filter((a, n) => !a.startsWith("--") && n !== i + 1);
const dir = "docs/about/charter";
const files = given.length
  ? given
  : readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => join(dir, f));

let over = 0;
for (const f of files) {
  const tokens = Math.ceil(readFileSync(f, "utf8").length / 4);
  const ok = tokens <= max;
  if (!ok) over++;
  console.log(`${f}: ${tokens}/${max} tokens${ok ? "" : ": over, split it"}`);
}
process.exit(over ? 1 : 0);
