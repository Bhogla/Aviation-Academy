#!/usr/bin/env node
/**
 * Extract hero video frames for the scroll-driven "camera flight" hero.
 *
 * Source : /Users/aasnaurza/Desktop/hero images/hero.mp4  (1280×720, 24 fps, ~19.1 s)
 * Output : public/hero-flight/{desktop,mobile}/frame_NNNN.webp  + manifest.json
 *
 * Uses ffmpeg-static (bundled binary), no Homebrew needed.
 *
 * Targets:
 *   desktop  ≤ 11 MB   (fps=15, w=1280, Q58) — about 287 frames
 *   mobile   ≤ 5 MB    (fps=10, w=960,  Q55) — about 191 frames
 *
 * If a folder overshoots, the script re-encodes it with -4 quality (floor 50).
 */

import ffmpegPath from 'ffmpeg-static';
import { spawnSync } from 'node:child_process';
import { mkdir, rm, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = '/Users/aasnaurza/Desktop/hero images/hero.mp4';
const ROOT = path.resolve(process.cwd(), 'public/hero-flight');
const MANIFEST = path.join(ROOT, 'manifest.json');

const CONFIGS = [
  {
    name: 'desktop',
    outDir: path.join(ROOT, 'desktop'),
    fps: 15,
    width: 1280,
    height: 720,
    startQuality: 58,
    minQuality: 50,
    targetBytes: 11 * 1024 * 1024,
  },
  {
    name: 'mobile',
    outDir: path.join(ROOT, 'mobile'),
    fps: 10,
    width: 960,
    height: 540,
    startQuality: 55,
    minQuality: 50,
    targetBytes: 5 * 1024 * 1024,
  },
];

async function dirBytesAndCount(dir) {
  const files = (await readdir(dir)).filter((f) => f.endsWith('.webp'));
  let total = 0;
  for (const f of files) {
    const s = await stat(path.join(dir, f));
    total += s.size;
  }
  return { bytes: total, count: files.length };
}

function runFfmpeg(args) {
  const res = spawnSync(ffmpegPath, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  if (res.status !== 0) {
    process.stderr.write(res.stderr?.toString() ?? '');
    throw new Error(`ffmpeg exited with code ${res.status}`);
  }
}

async function probeDuration() {
  // ffmpeg prints Duration on stderr; pull it out with a tiny probe pass.
  const res = spawnSync(ffmpegPath, ['-i', SRC, '-hide_banner'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const out = (res.stderr ?? Buffer.from('')).toString();
  const m = out.match(/Duration:\s*(\d+):(\d+):(\d+\.\d+)/);
  if (!m) return null;
  return +m[1] * 3600 + +m[2] * 60 + parseFloat(m[3]);
}

async function encode(cfg, quality) {
  await rm(cfg.outDir, { recursive: true, force: true });
  await mkdir(cfg.outDir, { recursive: true });

  // -vf fps=<n>,scale=<w>:-2 (keep aspect, even height)
  // -c:v libwebp with -q:v quality, -compression_level 6, strip metadata.
  // -an drops audio.
  const vf = `fps=${cfg.fps},scale=${cfg.width}:-2`;
  const outPattern = path.join(cfg.outDir, 'frame_%04d.webp');

  runFfmpeg([
    '-y',
    '-hide_banner',
    '-loglevel', 'error',
    '-i', SRC,
    '-an',
    '-vf', vf,
    '-c:v', 'libwebp',
    '-q:v', String(quality),
    '-compression_level', '6',
    '-preset', 'picture',
    '-map_metadata', '-1',
    outPattern,
  ]);

  const { bytes, count } = await dirBytesAndCount(cfg.outDir);
  // Probe one frame for its actual height (scale=-2 preserves aspect).
  const firstFrame = path.join(cfg.outDir, 'frame_0001.webp');
  const probe = spawnSync(
    ffmpegPath,
    ['-hide_banner', '-i', firstFrame],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );
  const probeOut = (probe.stderr ?? Buffer.from('')).toString();
  const sz = probeOut.match(/,\s*(\d+)x(\d+)/);
  const realW = sz ? +sz[1] : cfg.width;
  const realH = sz ? +sz[2] : cfg.height;

  return { bytes, count, width: realW, height: realH, quality };
}

async function encodeWithFallback(cfg) {
  let q = cfg.startQuality;
  const attempts = [];
  while (q >= cfg.minQuality) {
    const r = await encode(cfg, q);
    attempts.push({ quality: q, bytes: r.bytes, count: r.count });
    if (r.bytes <= cfg.targetBytes || q === cfg.minQuality) {
      return { ...r, attempts };
    }
    q -= 4;
  }
  // unreachable
  throw new Error('quality loop exhausted');
}

function mb(n) {
  return (n / (1024 * 1024)).toFixed(2) + ' MB';
}

async function main() {
  await mkdir(ROOT, { recursive: true });

  const duration = (await probeDuration()) ?? 19.1;

  const results = {};
  for (const cfg of CONFIGS) {
    console.log(`\n▶ ${cfg.name}: fps=${cfg.fps} width=${cfg.width} startQuality=${cfg.startQuality}`);
    const r = await encodeWithFallback(cfg);
    results[cfg.name] = { ...r, fps: cfg.fps };
    for (const a of r.attempts) {
      console.log(`  Q${a.quality}  →  ${a.count} frames, ${mb(a.bytes)}` +
        (a.bytes > cfg.targetBytes ? `   (over target ${mb(cfg.targetBytes)})` : ''));
    }
    if (r.bytes > cfg.targetBytes) {
      console.log(`  ⚠ final still over target; hit floor Q${cfg.minQuality}.`);
    }
  }

  const manifest = {
    placeholder: false,
    source: 'hero video v2 (Google Flow, 1280x720, 24fps)',
    duration,
    desktop: {
      count: results.desktop.count,
      width: results.desktop.width,
      height: results.desktop.height,
      fps: results.desktop.fps,
      path: '/hero-flight/desktop/frame_%04d.webp',
    },
    mobile: {
      count: results.mobile.count,
      width: results.mobile.width,
      height: results.mobile.height,
      fps: results.mobile.fps,
      path: '/hero-flight/mobile/frame_%04d.webp',
    },
  };
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

  console.log('\nmanifest written:', path.relative(process.cwd(), MANIFEST));
  console.log(`  desktop: ${results.desktop.count} frames @ ${results.desktop.fps}fps, ${mb(results.desktop.bytes)}`);
  console.log(`  mobile : ${results.mobile.count} frames @ ${results.mobile.fps}fps, ${mb(results.mobile.bytes)}`);
  console.log(`  video duration: ${duration.toFixed(2)}s`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
