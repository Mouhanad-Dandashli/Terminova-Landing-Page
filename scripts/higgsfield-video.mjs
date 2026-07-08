/**
 * Higgsfield morph generation for the showcase video.
 * Requires HF_API_KEY and HF_API_SECRET in .env.local (or environment).
 * API contract sourced from the official @higgsfield/client SDK.
 *
 *   node scripts/higgsfield-video.mjs motions
 *     List DoP motion presets (those with start_end_frame=true accept an
 *     end frame).
 *
 *   node scripts/higgsfield-video.mjs generate <start.jpg> <end.jpg> [motionId]
 *     Uploads both frames to Higgsfield's CDN, requests a start→end frame
 *     DoP generation, polls, downloads → showcase-gen/higgsfield-raw.mp4.
 *     Then: node scripts/encode-showcase.mjs showcase-gen/higgsfield-raw.mp4
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "showcase-gen");
mkdirSync(outDir, { recursive: true });

const BASE = "https://platform.higgsfield.ai";

const PROMPT = `Seamless continuous transformation: the terminal window slowly and steadily
rebuilds itself into the dashboard interface - panels assemble, typography
resolves, chart lines draw themselves in. Constant slow pace throughout, no
camera movement, no cuts, no flashes; the dark background stays perfectly
still. Clean, precise, engineered motion.`;

function creds() {
  const env = { ...process.env };
  if (!env.HF_API_KEY || !env.HF_API_SECRET) {
    const envFile = join(root, ".env.local");
    if (existsSync(envFile)) {
      const text = readFileSync(envFile, "utf8");
      env.HF_API_KEY ??= text.match(/^HF_API_KEY=(.+)$/m)?.[1]?.trim();
      env.HF_API_SECRET ??= text.match(/^HF_API_SECRET=(.+)$/m)?.[1]?.trim();
    }
  }
  if (!env.HF_API_KEY || !env.HF_API_SECRET) {
    console.error("HF_API_KEY / HF_API_SECRET not found in environment or .env.local");
    process.exit(1);
  }
  return { key: env.HF_API_KEY, secret: env.HF_API_SECRET };
}

function headers() {
  const { key, secret } = creds();
  // v2 uses Authorization: Key; v1 endpoints use hf-api-key/hf-secret. Send both.
  return {
    Authorization: `Key ${key}:${secret}`,
    "hf-api-key": key,
    "hf-secret": secret,
    "Content-Type": "application/json",
  };
}

async function api(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(),
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`${method} ${path} -> HTTP ${res.status}: ${text.slice(0, 800)}`);
  }
  return text ? JSON.parse(text) : {};
}

async function uploadImage(path) {
  const { upload_url, public_url } = await api("POST", "/files/generate-upload-url", {
    content_type: "image/jpeg",
  });
  const put = await fetch(upload_url, {
    method: "PUT",
    headers: { "Content-Type": "image/jpeg" },
    body: readFileSync(resolve(path)),
  });
  if (!put.ok) throw new Error(`CDN upload failed: HTTP ${put.status}`);
  console.log(`Uploaded ${path} -> ${public_url}`);
  return public_url;
}

async function poll(requestId) {
  for (let elapsed = 0; elapsed < 600_000; elapsed += 5000) {
    const status = await api("GET", `/requests/${requestId}/status`);
    const s = status.status ?? status.jobs?.[0]?.status;
    if (s === "completed") return status;
    if (s === "failed" || s === "nsfw" || s === "canceled") {
      throw new Error(`Generation ${s}: ${JSON.stringify(status).slice(0, 600)}`);
    }
    process.stdout.write(".");
    await new Promise((r) => setTimeout(r, 5000));
  }
  throw new Error("Timed out after 10 minutes");
}

function findVideoUrl(status) {
  for (const job of status.jobs ?? [status]) {
    const url = job.results?.raw?.url ?? job.result?.url ?? job.video?.url;
    if (url) return url;
  }
  throw new Error(`No video URL in: ${JSON.stringify(status).slice(0, 600)}`);
}

const [cmd, argA, argB, argMotion] = process.argv.slice(2);
try {
  if (cmd === "motions") {
    const motions = await api("GET", "/v1/motions");
    for (const m of motions) {
      console.log(
        `${m.start_end_frame ? "[start+end]" : "           "} ${m.id}  ${m.name}`,
      );
    }
  } else if (cmd === "generate" && argA && argB) {
    const [startUrl, endUrl] = [await uploadImage(argA), await uploadImage(argB)];

    const input = {
      model: "dop-standard",
      prompt: PROMPT,
      input_images: [{ type: "image_url", image_url: startUrl }],
      // End-frame field name isn't in public docs; the API's 422 validation
      // errors are self-describing, so a wrong guess reports the right name.
      input_end_frames: [{ type: "image_url", image_url: endUrl }],
      enhance_prompt: false,
    };
    if (argMotion) input.motion_id = argMotion;

    console.log("Submitting DoP start->end frame generation...");
    const submitted = await api("POST", "/v1/image2video/dop", input);
    const requestId = submitted.request_id ?? submitted.id;
    console.log(`Request ${requestId} - polling...`);
    const status = await poll(requestId);
    console.log("");

    const url = findVideoUrl(status);
    const video = await fetch(url);
    if (!video.ok) throw new Error(`Download failed: HTTP ${video.status}`);
    const file = join(outDir, "higgsfield-raw.mp4");
    writeFileSync(file, Buffer.from(await video.arrayBuffer()));
    console.log(`OK ${file}\nNext: node scripts/encode-showcase.mjs ${file}`);
  } else {
    console.error(
      "Usage:\n  node scripts/higgsfield-video.mjs motions\n" +
        "  node scripts/higgsfield-video.mjs generate <start.jpg> <end.jpg> [motionId]",
    );
    process.exit(1);
  }
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
