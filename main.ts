/**
 * bot-boostx5 — validator entry Boost-X make.fun
 * Competition: boost-x-daily-20261205-0800 ($100, 50 paid places)
 * Window: 2026-12-05 08:00 UTC — 2026-12-06 08:00 UTC
 * Bounty: https://make.fun/bounty/boost-x-daily-20261205-0800
 *
 * What this does:
 *  - Reads POSTS.json and validates it is {"posts": [...]} where every
 *    entry is an X post URL (https://x.com/... or https://twitter.com/...).
 *  - Reads .makefun/owner.json and validates it contains a wallet string.
 *  - Exits 0 when the structure is valid. An empty posts array is VALID:
 *    it simply means no quote posts have been collected yet.
 *
 * Run it (Node >= 22.6, type stripping built in, no dependencies):
 *   node main.ts
 *   node main.ts --posts POSTS.json --owner .makefun/owner.json
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const X_URL_RE =
  /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+(?:[/?#].*)?$/;
const WALLET_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/; // base58 Solana address

interface PostsFile {
  posts: string[];
}

interface OwnerFile {
  wallet: string;
}

function fail(message: string): never {
  console.error(`[bot-boostx5] ERROR: ${message}`);
  process.exit(1);
}

function parseArgs(argv: string[]): { postsPath: string; ownerPath: string } {
  let postsPath = "POSTS.json";
  let ownerPath = ".makefun/owner.json";
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--posts" && argv[i + 1]) postsPath = argv[++i];
    else if (argv[i] === "--owner" && argv[i + 1]) ownerPath = argv[++i];
    else if (argv[i] === "--help" || argv[i] === "-h") {
      console.log(
        "Usage: node main.ts [--posts POSTS.json] [--owner .makefun/owner.json]",
      );
      process.exit(0);
    }
  }
  return { postsPath, ownerPath };
}

function readJson<T>(path: string, label: string): T {
  let raw: string;
  try {
    raw = readFileSync(resolve(path), "utf-8");
  } catch {
    fail(`cannot read ${label} at ${path}`);
  }
  try {
    return JSON.parse(raw!) as T;
  } catch {
    fail(`${label} at ${path} is not valid JSON`);
  }
}

function validatePosts(data: unknown): string[] {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail('POSTS.json must be an object like {"posts": [...]}');
  }
  const posts = (data as PostsFile).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must contain a "posts" array');
  }
  const seen = new Set<string>();
  for (const [i, url] of posts.entries()) {
    if (typeof url !== "string" || !X_URL_RE.test(url)) {
      fail(`posts[${i}] is not a valid X post URL: ${JSON.stringify(url)}`);
    }
    if (seen.has(url)) {
      fail(`posts[${i}] is a duplicate URL: ${url}`);
    }
    seen.add(url);
  }
  return posts;
}

function validateOwner(data: unknown): string {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail(".makefun/owner.json must be an object like {\"wallet\": \"...\"}");
  }
  const wallet = (data as OwnerFile).wallet;
  if (typeof wallet !== "string" || !WALLET_RE.test(wallet)) {
    fail('.makefun/owner.json must contain a valid Solana "wallet" address');
  }
  return wallet;
}

function main(): void {
  const { postsPath, ownerPath } = parseArgs(process.argv.slice(2));

  const posts = validatePosts(readJson(postsPath, "POSTS.json"));
  const wallet = validateOwner(readJson(ownerPath, ".makefun/owner.json"));

  console.log("[bot-boostx5] POSTS.json OK");
  console.log(`[bot-boostx5] posts: ${posts.length}`);
  for (const url of posts) console.log(`  - ${url}`);
  if (posts.length === 0) {
    console.log("[bot-boostx5] (no quote posts yet — placeholder is valid)");
  }
  console.log("[bot-boostx5] owner wallet OK");
  console.log(`[bot-boostx5] wallet: ${wallet.slice(0, 4)}…${wallet.slice(-4)}`);
  console.log("[bot-boostx5] validation passed (exit 0)");
}

main();
