/**
 * Showcase video pipeline.
 *
 *   node scripts/encode-showcase.mjs --placeholder
 *     Synthesizes a temporary scrub-safe placeholder into public/showcase/.
 *
 *   node scripts/encode-showcase.mjs <input.mp4>
 *     Re-encodes the real (Higgsfield) render into public/showcase/showcase.mp4
 *     with an all-keyframe GOP — required so scroll-scrubbing can seek to any
 *     frame without stutter — and extracts the final frame as the poster.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "showcase");
mkdirSync(outDir, { recursive: true });

// Every frame a keyframe: scrubbing sets currentTime dozens of times per
// second, and inter-frame (P/B) GOPs make those seeks visibly stutter.
const SCRUB_SAFE = [
  "-an",
  "-c:v", "libx264",
  "-g", "1",
  "-keyint_min", "1",
  "-pix_fmt", "yuv420p",
  "-movflags", "+faststart",
];

const run = (args) => execFileSync(ffmpeg, ["-y", ...args], { stdio: "inherit" });

const arg = process.argv[2];
if (!arg) {
  console.error("Usage: node scripts/encode-showcase.mjs --placeholder | <input-video>");
  process.exit(1);
}

if (arg === "--placeholder") {
  const DUR = 8;
  const obsidian = "0x0c0a09";
  const copper = "0xc46a38";
  const cream = "0xf7e7db";
  const font =
    process.platform === "win32"
      ? "fontfile='C\\:/Windows/Fonts/consola.ttf'"
      : "font=monospace";
  const text = (str, from, to, size, color) =>
    `drawtext=${font}:text='${str}':fontsize=${size}:fontcolor=${color}` +
    `:x=(w-text_w)/2:y=(h-text_h)/2:enable='between(t,${from},${to})'`;

  const filter = [
    // three copy phases standing in for the prompt → build → production morph
    text("> build something ambitious_", 0, 2.6, 44, copper),
    text("compiling · designing · shipping", 2.6, 5.3, 40, cream),
    text("production ready.", 5.3, DUR, 48, copper),
    // copper progress bar so scrub position is obvious while testing
    `drawbox=x=0:y=ih-6:w='iw*t/${DUR}':h=6:color=${copper}:t=fill`,
  ].join(",");

  const out = join(outDir, "placeholder.mp4");
  run([
    "-f", "lavfi",
    "-i", `color=c=${obsidian}:s=1280x720:d=${DUR}:r=30`,
    "-vf", filter,
    ...SCRUB_SAFE,
    "-crf", "28",
    out,
  ]);
  run(["-sseof", "-0.1", "-i", out, "-frames:v", "1", "-update", "1", join(outDir, "poster.jpg")]);
  console.log(`\nPlaceholder written to ${outDir}`);
} else {
  const input = resolve(arg);
  if (!existsSync(input)) {
    console.error(`Input not found: ${input}`);
    process.exit(1);
  }
  const out = join(outDir, "showcase.mp4");
  run(["-i", input, ...SCRUB_SAFE, "-crf", "23", out]);
  // Poster = first frame: it's what shows at rest, before the scrub begins.
  run(["-i", out, "-frames:v", "1", "-update", "1", join(outDir, "poster.jpg")]);
  console.log(`\nEncoded ${out} — point ScrollVideo's src at /showcase/showcase.mp4`);
}
