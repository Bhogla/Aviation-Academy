#!/usr/bin/env node
/**
 * Optimize course photos from /Users/aasnaurza/Desktop/hero images/program/
 * into public/images/courses/ as two WebPs per course:
 *   {id}-thumb.webp   128×128, Q80   (tight face crop for portraits)
 *   {id}-card.webp    640×640, Q78   (centre crop, full image)
 *
 * Targets: thumbs < 10 KB, cards < 60 KB. We step quality down in -5
 * increments if we're over, clamped at Q60.
 *
 * Run with: `node scripts/optimize-course-images.mjs`
 */

import sharp from 'sharp';
import { mkdir, stat, readFile } from 'node:fs/promises';
import path from 'node:path';

const SRC_DIR = '/Users/aasnaurza/Desktop/hero images/program';
const OUT_DIR = path.resolve(process.cwd(), 'public/images/courses');

/**
 * Face-centric portraits: use the top 78% rows and the middle 78% columns so
 * the face fills the circle. Jet gets a straight centre crop.
 */
const MAPPING = [
  { src: '1.png', id: 'cpl',          portrait: true  },
  { src: '2.png', id: 'cpss',         portrait: false },
  { src: '3.png', id: 'cabin-crew',   portrait: true  },
  { src: '4.png', id: 'ground-staff', portrait: true  },
];

const THUMB = { size: 128, startQuality: 80, minQuality: 60, target: 10 * 1024 };
const CARD  = { size: 640, startQuality: 78, minQuality: 60, target: 60 * 1024 };

/** Portrait thumb crop: top 78% rows, centre-horizontal 78% columns. */
function portraitSquareCrop(width, height) {
  const sqSide = Math.min(width, Math.round(height * 0.78));
  const left = Math.round((width - sqSide) / 2);
  const top = 0; // keep the top so the face isn't chopped
  return { left, top, width: sqSide, height: sqSide };
}

/** Centre square crop (for the jet). */
function centreSquareCrop(width, height) {
  const side = Math.min(width, height);
  return {
    left: Math.round((width - side) / 2),
    top: Math.round((height - side) / 2),
    width: side,
    height: side,
  };
}

async function writeWithQualityFallback(pipelineFactory, outPath, cfg, label) {
  const steps = [];
  let q = cfg.startQuality;
  while (q >= cfg.minQuality) {
    const pipeline = pipelineFactory();
    await pipeline.webp({ quality: q, effort: 6 }).toFile(outPath);
    const { size } = await stat(outPath);
    steps.push({ quality: q, size });
    if (size <= cfg.target) break;
    q -= 5;
  }
  return { label, outPath, steps };
}

async function processOne({ src, id, portrait }) {
  const srcPath = path.join(SRC_DIR, src);
  const buf = await readFile(srcPath);
  const srcSize = buf.length;
  const meta = await sharp(buf).metadata();
  const { width, height } = meta;

  // ── THUMB ────────────────────────────────────────────────────────
  const thumbCrop = portrait
    ? portraitSquareCrop(width, height)
    : centreSquareCrop(width, height);
  const thumbPath = path.join(OUT_DIR, `${id}-thumb.webp`);
  const thumbFactory = () =>
    sharp(buf)
      .rotate()
      .extract(thumbCrop)
      .resize(THUMB.size, THUMB.size, { fit: 'cover' })
      .withMetadata({ orientation: undefined, density: undefined, exif: undefined, icc: undefined, iptc: undefined, xmp: undefined });
  const thumbRes = await writeWithQualityFallback(thumbFactory, thumbPath, THUMB, 'thumb');

  // ── CARD ─────────────────────────────────────────────────────────
  // Full image, centre square crop at natural size, then resize.
  const cardCrop = centreSquareCrop(width, height);
  const cardPath = path.join(OUT_DIR, `${id}-card.webp`);
  const cardFactory = () =>
    sharp(buf)
      .rotate()
      .extract(cardCrop)
      .resize(CARD.size, CARD.size, { fit: 'cover' })
      .withMetadata({ orientation: undefined, density: undefined, exif: undefined, icc: undefined, iptc: undefined, xmp: undefined });
  const cardRes = await writeWithQualityFallback(cardFactory, cardPath, CARD, 'card');

  return { id, src, srcSize, thumb: thumbRes, card: cardRes };
}

function kb(n) {
  return (n / 1024).toFixed(1).padStart(6) + ' KB';
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const results = [];
  for (const row of MAPPING) {
    results.push(await processOne(row));
  }

  // ── Report ──────────────────────────────────────────────────────
  console.log('\nbefore/after sizes:');
  console.log('─'.repeat(72));
  console.log(`${'id'.padEnd(14)} ${'src'.padEnd(10)} ${'kind'.padEnd(6)} ${'before'.padStart(10)}   ${'after'.padStart(10)}   q`);
  console.log('─'.repeat(72));
  for (const r of results) {
    for (const kind of ['thumb', 'card']) {
      const { steps, outPath } = r[kind];
      const final = steps[steps.length - 1];
      console.log(
        `${r.id.padEnd(14)} ${r.src.padEnd(10)} ${kind.padEnd(6)} ${kb(r.srcSize)}   ${kb(final.size)}   Q${final.quality}` +
          (steps.length > 1 ? `   (tried ${steps.map((s) => 'Q' + s.quality).join(', ')})` : '')
      );
      const cfg = kind === 'thumb' ? THUMB : CARD;
      if (final.size > cfg.target) {
        console.log(
          `   ⚠  ${path.basename(outPath)} is ${kb(final.size).trim()} (target ${kb(cfg.target).trim()}); hit min quality Q${cfg.minQuality}.`
        );
      }
    }
  }
  console.log('─'.repeat(72));
  console.log(`wrote 8 files to ${path.relative(process.cwd(), OUT_DIR)}/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
