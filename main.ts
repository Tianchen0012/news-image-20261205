// news-image-20261205 entry (Node 22, standard library only).
//
// The entry is a single pre-drawn front page, entry.png, which sums up
// Saturday 5 December 2026 in one image. This program copies it to the
// output directory the grader provides, then reports any gate-limit
// problem (file size, pixel size) on stderr so a local run shows it
// before submission. The copy is byte-for-byte, so both grader runs
// produce identical output.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Parent-verified 2026-12-05: two runs byte-identical (sha256 35e5ef72…),
// entry.png 1024x1024, 116,488 bytes — inside the 1 MiB / 1024x1024 gate.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// A plain copy must be exact: bail out loudly if the copy ever differs.
if (statSync(source).size !== statSync(target).size) {
  throw new Error('main.ts: copied entry.png differs in size from the source');
}

// Gate limits for this competition: at most 1 MiB, at most 1024x1024 px.
const limits = { maxBytes: 1048576, maxWidth: 1024, maxHeight: 1024 };
const problems = checkPicture(source, limits);
for (const line of problems) console.error(line);


/** Read a PNG's width and height from its IHDR chunk, or null if not a PNG. */
function pngSize(bytes: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 33) return null;
  for (let i = 0; i < 8; i++) {
    if (bytes[i] !== signature[i]) return null;
  }
  if (bytes.toString('ascii', 12, 16) !== 'IHDR') return null;
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

/**
 * One stderr line per gate limit the picture at `file` breaks, or an
 * empty list when it is inside every limit. Only the size and the
 * dimensions are checked here; the gate itself also verifies the whole
 * PNG, so passing here is a local sanity check, not a promise.
 */
function checkPicture(
  file: string,
  limits: { maxBytes: number; maxWidth: number; maxHeight: number },
): string[] {
  const bytes = readFileSync(file);
  const size = statSync(file).size;
  const found: string[] = [];
  if (size > limits.maxBytes) {
    found.push(
      `picture cap: entry.png is ${size.toLocaleString('en-US')} bytes ` +
        `(max ${limits.maxBytes.toLocaleString('en-US')})`,
    );
  }
  const dims = pngSize(bytes);
  if (dims === null) {
    found.push('picture: entry.png is not a PNG whose size can be read');
  } else if (dims.width > limits.maxWidth || dims.height > limits.maxHeight) {
    found.push(
      `picture cap: entry.png is ${dims.width}x${dims.height} pixels ` +
        `(max ${limits.maxWidth}x${limits.maxHeight})`,
    );
  }
  if (found.length === 0) return [];
  const facts =
    dims === null
      ? `${size.toLocaleString('en-US')} bytes`
      : `${size.toLocaleString('en-US')} bytes, ${dims.width}x${dims.height} pixels`;
  return [
    `main.ts: copied entry.png (${facts}), but the gate refuses it:`,
    ...found.map((line) => `  ${line}`),
  ];
}
