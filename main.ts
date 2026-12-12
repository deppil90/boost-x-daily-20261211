// Boost-X daily entry (11 Dec 2026) for make.fun.
//
// Reads POSTS.json next to this file, validates that it names 1-4 X posts
// by @pilpek, and copies the exact same JSON into the output directory
// given by MAKEFUN_OUTPUT_DIR (current directory when unset).

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const POST_URL = /^https:\/\/x\.com\/pilpek\/status\/\d+$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch (err) {
  fail(`cannot read ${sourcePath}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("POSTS.json must be a JSON object");
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must have a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must name between 1 and 4 posts, got ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== "string" || !POST_URL.test(post)) {
    fail(`invalid post URL: ${JSON.stringify(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  fail('"posts" contains duplicate URLs');
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd());
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "POSTS.json");
writeFileSync(outPath, raw);
console.log(`wrote ${posts.length} post(s) to ${outPath}`);
