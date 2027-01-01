#!/usr/bin/env node
/**
 * Build & test gate: refuses any invented, OSS-117, or pending/unverified quote
 * in published source files, and checks that all published quotes are attested
 * with unique slugs and numbers.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const EXCLUDE = new Set([
  "src/data/quotes-guard-lists.ts",
  "scripts/check-quotes.mjs",
]);

function normalise(s) {
  return s
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[\u00a0\u202f]/g, " ")
    .replace(/[«»"“”!?.,:;…]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(ROOT, full);
    if (EXCLUDE.has(rel)) continue;
    if (entry.isDirectory()) {
      walk(full, acc);
    } else if (/\.(ts|tsx|mjs|js|css|md|json)$/.test(entry.name)) {
      acc.push({ rel, text: fs.readFileSync(full, "utf8") });
    }
  }
  return acc;
}

const listsSrc = fs.readFileSync(
  path.join(ROOT, "src/data/quotes-guard-lists.ts"),
  "utf8",
);
const stringRe = /"([^"]+)"/g;
const forbidden = [];
for (const m of listsSrc.matchAll(stringRe)) {
  forbidden.push(m[1]);
}

const files = walk(path.join(ROOT, "src"));
const errors = [];

for (const { rel, text } of files) {
  if (text.includes("quotes-guard-lists")) {
    errors.push(`${rel}: must never import quotes-guard-lists.ts`);
  }
  const normText = normalise(text);
  for (const line of forbidden) {
    const normLine = normalise(line);
    if (normLine && normText.includes(normLine)) {
      errors.push(`${rel}: contains forbidden/unverified line « ${line} »`);
    }
  }
}

const quotesSrc = fs.readFileSync(path.join(ROOT, "src/data/quotes.ts"), "utf8");
const slugs = [...quotesSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const nums = [...quotesSrc.matchAll(/\bn:\s*(\d+)/g)].map((m) => Number(m[1]));
const statuses = [...quotesSrc.matchAll(/textStatus:\s*"([^"]+)"/g)].map((m) => m[1]);

if (slugs.length === 0) errors.push("src/data/quotes.ts: no quotes found");
if (new Set(slugs).size !== slugs.length) errors.push("src/data/quotes.ts: duplicate slug");
if (new Set(nums).size !== nums.length) errors.push("src/data/quotes.ts: duplicate quote number");
if (statuses.some((s) => s !== "attested")) {
  errors.push("src/data/quotes.ts: contains non-attested quote");
}

if (errors.length > 0) {
  console.error("Quote guard failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(`Quote guard OK: ${slugs.length} attested quotes checked across ${files.length} source files.`);
