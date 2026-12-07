// Entry program for the make.fun boost-posts bounty boost-x-daily-20261207-2000 (Node 22, standard library only).
//
// It copies POSTS.json from the repository root to the output directory and exits 0. That is the whole job.
// The entry itself is the posts on X: up to 4 posts of our own, each quoting a different one of make.fun's
// newest posts on x.com/makefunai, with make.fun or @makefunai and our play code in each post's own words.
// The house reads POSTS.json from the repository and the posts from X, so nothing this program writes is scored.
//
// POSTS.json holds a placeholder address until Gideon posts from @FateValentineID and hands back the real URLs.
// Replace the placeholder with those addresses before the entry is submitted.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BOT_DIR =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Read-back validation: the copy just written must be a well formed post list
// of 1 to 4 non-empty URLs, so a bad POSTS.json fails loudly here instead of
// silently reaching the house.
try {
  const parsed = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8')) as unknown;
  if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
    throw new Error('POSTS.json must be an object with a "posts" list');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error(`POSTS.json must list 1 to 4 posts, found ${Array.isArray(posts) ? posts.length : 'not a list'}`);
  }
  for (const [index, item] of posts.entries()) {
    if (typeof item !== 'string' || item.trim().length === 0) {
      throw new Error(`POSTS.json entry ${index} must be a non-empty post URL string`);
    }
  }
} catch (err) {
  console.error(`POSTS.json failed validation: ${(err as Error).message}`);
  process.exit(1);
}
