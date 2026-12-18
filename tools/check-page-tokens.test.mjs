// node --test tools/check-page-tokens.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const script = new URL("./check-page-tokens.mjs", import.meta.url).pathname;
const dir = mkdtempSync(join(tmpdir(), "tokens-"));

function run(name, text, extra = []) {
  const file = join(dir, name);
  mkdirSync(join(file, ".."), { recursive: true });
  writeFileSync(file, text);
  return spawnSync("node", [script, file, ...extra], { encoding: "utf8" });
}

const code = "```ts\n" + "const x = 1;\n".repeat(300) + "```\n";

test("fenced code does not count", () => {
  const r = run("a.md", `# T\n\nShort prose.\n\n${code}`);
  assert.equal(r.status, 0, r.stdout);
});

test("code-group contents do not count", () => {
  const body = "::: code-group Request\n\n" + code + "\n:::\n";
  const r = run("b.md", `# T\n\n## Step\n\n${body}`);
  assert.equal(r.status, 0, r.stdout);
});

test("prose still counts", () => {
  const r = run("c.md", "# T\n\n" + "word ".repeat(400));
  assert.equal(r.status, 1, r.stdout);
});

test("two code groups under one step fail", () => {
  const g = "::: code-group A\n\n```ts\nx\n```\n\n:::\n\n";
  const r = run("d.md", `# T\n\n## Step\n\n${g}${g}`);
  assert.equal(r.status, 1, r.stdout);
});

test("one code group per step passes", () => {
  const g = "::: code-group A\n\n```ts\nx\n```\n\n:::\n\n";
  const r = run("e.md", `# T\n\n## One\n\n${g}## Two\n\n${g}`);
  assert.equal(r.status, 0, r.stdout);
});

function group(title) {
  return `::: code-group ${title}\n\n\`\`\`ts\nx\n\`\`\`\n\n:::\n\n`;
}

test("an API page may hold one Request and one Response group", () => {
  const r = run("api/f.md", `# T\n\n${group("Request")}${group("Response")}`);
  assert.equal(r.status, 0, r.stdout);
});

test("two Request groups on an API page fail", () => {
  const r = run("api/g.md", `# T\n\n${group("Request")}${group("Request")}`);
  assert.equal(r.status, 1, r.stdout);
});

test("an extra group on an API page fails", () => {
  const r = run(
    "api/h.md",
    `# T\n\n${group("Request")}${group("Response")}${group("Other")}`,
  );
  assert.equal(r.status, 1, r.stdout);
});

test("the default run covers every page under docs/", () => {
  const r = spawnSync("node", [script, "--list"], { encoding: "utf8" });
  assert.match(r.stdout, /docs\/api\//);
  assert.match(r.stdout, /docs\/about\/charter\//);
});
