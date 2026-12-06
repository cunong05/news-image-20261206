// news-image-20261206 — "Sum up 6 December's world news in one image".
// The poster (entry.png, 1024x1024) is drawn in this repository; this program
// copies it to the grader's output directory, byte for byte, every run.
// No network, no clock, no randomness: two runs write identical bytes.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//               sha256sum out/entry.png   (same on every run)

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SRC = new URL('./entry.png', import.meta.url);

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, join(OUT_DIR, 'entry.png'));

// Local sanity check (the gate itself re-checks): report on stderr when the
// picture would be refused, so a local run shows it before submission.
const size = statSync(SRC).size;
if (size > 1048576) {
  console.error(`picture cap: entry.png is ${size} bytes (max 1048576)`);
}
// The PNG's IHDR (bytes 16-23) carries width then height, big-endian.
const head = readFileSync(SRC).subarray(0, 24);
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  console.error(`picture cap: entry.png is ${width}x${height} pixels (max 1024x1024)`);
}
