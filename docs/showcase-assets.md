# Showcase video — asset generation guide

The Showcase section (`src/components/sections/showcase/`) scrubs a video with
scroll. It currently plays `public/showcase/placeholder.mp4` (synthetic). This
guide produces the real asset: **a continuous morph from a terminal prompt to
a finished product UI** — the "from prompt to production" tagline as motion.

Rules that make or break the result:

- **One continuous transformation, zero cuts.** Users pause the video at
  arbitrary frames while scrubbing; a cut looks broken.
- **Slow, constant motion.** Fast motion turns into frame-soup when scrubbed.
- **Brand:** obsidian `#0c0a09` surfaces, copper `#c46a38` accents, cream
  `#f7e7db` text. **No gradients anywhere** — flat surfaces only.
- 16:9, 1920×1080, 6–8 seconds.

## Step 1 — Nano Banana (Gemini): two keyframes

**Frame A — the prompt:**

> A macOS-style terminal window floating centered on a pitch-black obsidian
> background (#0c0a09), flat matte surfaces with absolutely no gradients or
> glow. The terminal has a thin burnt-copper (#c46a38) border, three small
> copper traffic-light dots, and one line of monospace text in copper:
> `> terminova init "your-vision"` with a block cursor. Minimal, premium,
> editorial software-studio aesthetic. Straight-on camera, generous empty
> margins around the window. 16:9.

**Frame B — the production UI:**

> A sleek finished SaaS dashboard UI filling the same floating window position
> on the same pitch-black obsidian background (#0c0a09): flat dark panels,
> burnt-copper (#c46a38) accent charts and buttons, cream (#f7e7db) monospace
> and sans-serif text, thin copper hairline borders. Absolutely no gradients,
> no glassmorphism, no glow — flat matte surfaces only. Same straight-on
> camera, same margins and window scale as a terminal window would occupy.
> Minimal premium editorial aesthetic. 16:9.

Tips: generate B by editing A ("turn this terminal into a finished dashboard,
keep position/scale/palette") so composition stays locked.

## Step 2 — Higgsfield: the morph

Use start-frame + end-frame (image-to-video with both keyframes), Frame A →
Frame B:

> Seamless continuous transformation: the terminal window slowly rebuilds
> itself into the dashboard interface — panels assemble, typography resolves,
> chart lines draw in. Constant slow pace, no camera movement, no cuts, no
> flashes, dark background stays perfectly still. 6–8 seconds.

Reject takes that flash, cut, or move the camera — scrubbing amplifies all
three.

## Step 3 — Encode for scrubbing (mandatory)

Scrubbing seeks `video.currentTime` continuously; a normal encode (keyframe
every ~250 frames) stutters badly. Re-encode with every frame a keyframe:

```
node scripts/encode-showcase.mjs path\to\higgsfield-render.mp4
```

This writes `public/showcase/showcase.mp4` (all-keyframe H.264, faststart,
audio stripped) and `public/showcase/poster.jpg` (first frame — the poster is
what shows at rest before the scrub begins, so it must match the video start).

## Step 4 — Point the section at the real files

In `src/components/sections/showcase/showcase.tsx` change:

```tsx
src="/showcase/placeholder.mp4"  →  src="/showcase/showcase.mp4"
```

Then delete `public/showcase/placeholder.mp4`.
