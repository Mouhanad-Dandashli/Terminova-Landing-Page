/**
 * Showcase asset generation via the Gemini API.
 * Requires GEMINI_API_KEY in .env.local (or the environment).
 *
 *   node scripts/generate-showcase.mjs frame-a
 *     3 candidates of the terminal keyframe → showcase-gen/frame-a-{1..3}.jpg
 *
 *   node scripts/generate-showcase.mjs frame-b <chosen-frame-a.jpg>
 *     3 candidates of the dashboard keyframe, edited from the chosen Frame A
 *     so composition/palette stay locked → showcase-gen/frame-b-{1..3}.jpg
 *
 *   node scripts/generate-showcase.mjs video <frame-a.jpg> <frame-b.jpg>
 *     Veo 3.1 first→last frame interpolation → showcase-gen/veo-raw.mp4.
 *     Then run: node scripts/encode-showcase.mjs showcase-gen/veo-raw.mp4
 *
 * Models (verified 2026-07): image = gemini-3.1-flash-image (Nano Banana 2)
 * via POST /v1beta/interactions (JPEG output only); video =
 * veo-3.1-generate-preview via predictLongRunning + operation polling.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "showcase-gen");
mkdirSync(outDir, { recursive: true });

const BASE = "https://generativelanguage.googleapis.com/v1beta";
const IMAGE_MODEL = "gemini-3.1-flash-image";
const VIDEO_MODEL = "veo-3.1-generate-preview";
const CANDIDATES = 3;

const BRAND = `Brand rules (strict): pitch-black obsidian background #0c0a09, burnt-copper
#c46a38 accents, cream #f7e7db secondary text. Flat matte surfaces ONLY —
absolutely no gradients, no glow, no glassmorphism, no reflections. Minimal,
premium, editorial software-studio aesthetic. Straight-on camera, generous
even margins. 16:9.`;

const FRAME_A_PROMPT = `A macOS-style terminal window floating centered on the background. The
terminal has a thin copper border, three small copper traffic-light dots in
its title bar reading "terminova — zsh", and exactly one line of monospace
copper text: > terminova init "your-vision"  followed by a block cursor.
${BRAND}`;

const FRAME_B_PROMPT = `Using the provided image: transform the terminal window into a sleek
finished SaaS analytics dashboard occupying the exact same position, scale
and margins. Flat dark panels, copper accent line-charts and buttons, cream
monospace labels, thin copper hairline borders. Keep the background, camera
angle and window footprint identical to the input image. ${BRAND}`;

const VIDEO_PROMPT = `Seamless continuous transformation: the terminal window slowly and steadily
rebuilds itself into the dashboard interface — panels assemble, typography
resolves, chart lines draw themselves in. Constant slow pace throughout, no
camera movement, no cuts, no flashes, no fades to black; the dark background
stays perfectly still. Clean, precise, engineered motion.`;

function apiKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const envFile = join(root, ".env.local");
  if (existsSync(envFile)) {
    const m = readFileSync(envFile, "utf8").match(/^GEMINI_API_KEY=(.+)$/m);
    if (m) return m[1].trim();
  }
  console.error("GEMINI_API_KEY not found in environment or .env.local");
  process.exit(1);
}

async function api(path, body) {
  const res = await fetch(`${BASE}/${path}`, {
    method: "POST",
    headers: { "x-goog-api-key": apiKey(), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`${path} -> HTTP ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

function extractImage(interaction) {
  if (interaction.output_image?.data) return interaction.output_image.data;
  // Some responses return the image inside model_output steps instead.
  for (const step of interaction.steps ?? []) {
    for (const block of step.content ?? []) {
      if (block.type === "image" && block.data) return block.data;
    }
  }
  throw new Error(`No image in response: ${JSON.stringify(interaction).slice(0, 400)}`);
}

async function generateImage(input, file) {
  const interaction = await api("interactions", {
    model: IMAGE_MODEL,
    input,
    response_format: {
      type: "image",
      mime_type: "image/jpeg",
      aspect_ratio: "16:9",
      image_size: "2K",
    },
  });
  writeFileSync(file, Buffer.from(extractImage(interaction), "base64"));
  console.log(`OK ${file}`);
}

async function candidates(makeInput, name) {
  for (let i = 1; i <= CANDIDATES; i++) {
    await generateImage(makeInput(), join(outDir, `${name}-${i}.jpg`));
  }
}

const b64 = (path) => readFileSync(resolve(path)).toString("base64");
const imageBlock = (path) => ({ type: "image", mime_type: "image/jpeg", data: b64(path) });

async function generateVideo(firstPath, lastPath) {
  const start = await api(`models/${VIDEO_MODEL}:predictLongRunning`, {
    instances: [
      {
        prompt: VIDEO_PROMPT,
        image: { inlineData: { mimeType: "image/jpeg", data: b64(firstPath) } },
        lastFrame: { inlineData: { mimeType: "image/jpeg", data: b64(lastPath) } },
      },
    ],
    parameters: { aspectRatio: "16:9", resolution: "1080p", generateAudio: false },
  });

  console.log(`Operation: ${start.name} — polling (Veo takes 1-5 min)…`);
  let op = start;
  while (!op.done) {
    await new Promise((r) => setTimeout(r, 10_000));
    const res = await fetch(`${BASE}/${op.name}`, {
      headers: { "x-goog-api-key": apiKey() },
    });
    op = await res.json();
    process.stdout.write(".");
  }
  console.log("");
  if (op.error) throw new Error(`Veo failed: ${JSON.stringify(op.error)}`);

  const uri = op.response?.generateVideoResponse?.generatedSamples?.[0]?.video?.uri;
  if (!uri) throw new Error(`No video URI: ${JSON.stringify(op.response).slice(0, 400)}`);

  const video = await fetch(uri, {
    headers: { "x-goog-api-key": apiKey() },
    redirect: "follow",
  });
  if (!video.ok) throw new Error(`Download failed: HTTP ${video.status}`);
  const file = join(outDir, "veo-raw.mp4");
  writeFileSync(file, Buffer.from(await video.arrayBuffer()));
  console.log(`OK ${file}\nNext: node scripts/encode-showcase.mjs ${file}`);
}

const [cmd, argA, argB] = process.argv.slice(2);
try {
  if (cmd === "frame-a") {
    await candidates(() => [{ type: "text", text: FRAME_A_PROMPT }], "frame-a");
  } else if (cmd === "frame-b" && argA) {
    await candidates(
      () => [{ type: "text", text: FRAME_B_PROMPT }, imageBlock(argA)],
      "frame-b",
    );
  } else if (cmd === "video" && argA && argB) {
    await generateVideo(argA, argB);
  } else {
    console.error(
      "Usage:\n  node scripts/generate-showcase.mjs frame-a\n" +
        "  node scripts/generate-showcase.mjs frame-b <frame-a.jpg>\n" +
        "  node scripts/generate-showcase.mjs video <frame-a.jpg> <frame-b.jpg>",
    );
    process.exit(1);
  }
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
