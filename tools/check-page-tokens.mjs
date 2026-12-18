#!/usr/bin/env node
// Token budget for the visual charter pages: at most 400 tokens a page,
// counted as ceil(chars / 4) over the file, front matter included. Fenced
// code blocks and code-group contents do not count. A page holds at most one
// code group per step heading (h2/h3), and an API page (a path with an `api`
// folder) at most one in all. Node standard library only.
//
//   node tools/check-page-tokens.mjs [--max N] [FILE...]
//
// FILE defaults to every Markdown page in docs/about/charter/. Exits 1 and
// names a page that is over.

import { readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";

const args = process.argv.slice(2);
const i = args.indexOf("--max");
const max = i >= 0 ? Number(args[i + 1]) : 400;
const given = args.filter(
  (a, n) => !a.startsWith("--") && (i < 0 || n !== i + 1),
);
const dir = "docs/about/charter";
const files = given.length
  ? given
  : readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => join(dir, f));

// Split a page into counted text and code groups. A code group is a
// `::: code-group` container; a fence outside one is plain code.
function scan(text) {
  let counted = "";
  let fence = null;
  let inGroup = false;
  let groupsInStep = 0;
  let groupsTotal = 0;
  let stepFail = false;
  for (const line of text.split("\n")) {
    const f = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (f && f[1][0] === fence[0] && f[1].length >= fence.length)
        fence = null;
      continue;
    }
    if (f) {
      fence = f[1];
      continue;
    }
    if (inGroup) {
      if (/^\s*:::\s*$/.test(line)) inGroup = false;
      continue;
    }
    if (/^\s*:{3,}\s*code-group\b/.test(line)) {
      inGroup = true;
      groupsTotal++;
      if (++groupsInStep > 1) stepFail = true;
      continue;
    }
    if (/^#{2,3}\s/.test(line)) groupsInStep = 0;
    counted += line + "\n";
  }
  return { counted, groupsTotal, stepFail };
}

let over = 0;
for (const f of files) {
  const { counted, groupsTotal, stepFail } = scan(readFileSync(f, "utf8"));
  const tokens = Math.ceil(counted.length / 4);
  const isApi = f.split(sep).includes("api");
  const problems = [];
  if (tokens > max) problems.push("over, split it");
  if (stepFail) problems.push("more than one code group under a step");
  if (isApi && groupsTotal > 1)
    problems.push("more than one code group on an API page");
  if (problems.length) over++;
  console.log(
    `${f}: ${tokens}/${max} tokens${problems.length ? ": " + problems.join("; ") : ""}`,
  );
}
process.exit(over ? 1 : 0);
