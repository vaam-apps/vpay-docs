#!/usr/bin/env node
// Token budget for the visual charter pages: at most 400 tokens a page,
// counted as ceil(chars / 4) over the file, front matter included. Fenced
// code blocks and code-group contents do not count. A page holds at most one
// code group per step heading (h2/h3), and an API page (a path with an `api`
// folder) at most one in all. Node standard library only.
//
//   node tools/check-page-tokens.mjs [--max N] [--list] [FILE...]
//
// FILE defaults to every Markdown page under docs/. Pages named in
// tools/check-page-tokens.allow.json may be over budget, but only up to the
// token count recorded there: the list only shrinks. A listed page that now
// passes, or grows, fails the run. Files named on the command line are checked
// strictly, with no allow-list. An API page may hold one Request and one
// Response code group. Exits 1 and names a page that is over.

import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, sep } from "node:path";

const args = process.argv.slice(2);
const i = args.indexOf("--max");
const max = i >= 0 ? Number(args[i + 1]) : 400;
const given = args.filter(
  (a, n) => !a.startsWith("--") && (i < 0 || n !== i + 1),
);

function walk(d) {
  return readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.name === "node_modules" || e.name.startsWith(".")
      ? []
      : e.isDirectory()
        ? walk(join(d, e.name))
        : e.name.endsWith(".md")
          ? [join(d, e.name)]
          : [],
  );
}
const files = given.length ? given : walk("docs").sort();
if (args.includes("--list")) {
  console.log(files.join("\n"));
  process.exit(0);
}
const allowPath = new URL("./check-page-tokens.allow.json", import.meta.url);
const allow =
  !given.length && existsSync(allowPath)
    ? JSON.parse(readFileSync(allowPath, "utf8"))
    : {};

// Split a page into counted text and code groups. A code group is a
// `::: code-group` container; a fence outside one is plain code.
function scan(text) {
  let counted = "";
  let fence = null;
  let inGroup = false;
  let groupsInStep = 0;
  let groupsTotal = 0;
  let stepFail = false;
  const kinds = {};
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
      const title = line
        .replace(/^\s*:{3,}\s*code-group\s*/, "")
        .trim()
        .toLowerCase();
      kinds[title] = (kinds[title] || 0) + 1;
      if (++groupsInStep > 1) stepFail = true;
      continue;
    }
    if (/^#{2,3}\s/.test(line)) groupsInStep = 0;
    counted += line + "\n";
  }
  return { counted, groupsTotal, stepFail, kinds };
}

let over = 0;
for (const f of files) {
  const { counted, groupsTotal, stepFail, kinds } = scan(
    readFileSync(f, "utf8"),
  );
  const tokens = Math.ceil(counted.length / 4);
  const isApi = f.split(sep).includes("api");
  const problems = [];
  if (tokens > max) problems.push("over, split it");
  if (isApi) {
    const extra = Object.entries(kinds).some(
      ([k, n]) => n > 1 || (k !== "request" && k !== "response"),
    );
    if (extra)
      problems.push("an API page holds one Request and one Response group");
  } else if (stepFail) {
    problems.push("more than one code group under a step");
  }
  const key = f.split(sep).join("/");
  if (key in allow) {
    if (!problems.length) {
      problems.push("passes now: remove it from the allow-list");
    } else if (
      tokens > allow[key] ||
      problems.some((p) => !p.startsWith("over"))
    ) {
      problems.push(`allow-list ceiling is ${allow[key]} tokens, shrink only`);
    } else {
      console.log(
        `${f}: ${tokens}/${max} tokens: allow-listed (ceiling ${allow[key]})`,
      );
      continue;
    }
  }
  if (problems.length) over++;
  console.log(
    `${f}: ${tokens}/${max} tokens${problems.length ? ": " + problems.join("; ") : ""}`,
  );
}
process.exit(over ? 1 : 0);
