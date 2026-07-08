# Terminova — Tailwind theme (v2 · Copper / Obsidian)

Wordmark-first identity as a drop-in Tailwind theme. Flat copper accent, no gradient
sheen, aperture ring as the brand device. Ships for **Tailwind v4** and **v3**.
Open `preview.html` to see it (fonts embedded, no build needed).

```
v4/terminova-theme.css   → Tailwind v4 (@theme) — recommended
v3/tailwind.config.js + v3/terminova.css → Tailwind v3
tokens.json              → framework-agnostic tokens
preview.html             → live self-contained demo
```

## Fonts (pick one)
- Fontsource (works as-is): `npm i @fontsource-variable/space-grotesk @fontsource-variable/jetbrains-mono @fontsource-variable/cairo` then import once.
- Google Fonts: uncomment the `@import` at the top of the v4 theme.
- next/font: point the `--font-*` values at your generated CSS variables.

## v4
```css
@import "./terminova-theme.css";   /* already imports tailwindcss */
```
Add `class="dark"` to `<html>` to flip. Done.

## v3
Use the provided `tailwind.config.js` + `terminova.css` (has `@tailwind` + vars + components). `darkMode:"class"` is set.

## Utilities
Semantic (flip with `.dark`): `bg-canvas` `bg-surface` `bg-surface-2` `text-ink`
`text-muted` `border-line` `text-accent`/`tm-accent` `tm-bg-copper` `ring-ring`.
Scales: `*-copper-{50–900}` `*-obsidian-{600–950}` `text-cream`.
Type: `font-display` · `font-sans` · `font-mono` · `font-arabic` (auto under `[dir="rtl"]`).
Radius `rounded-{xs..xl}` · Shadow `shadow-{elevate,copper}`.

Components: `btn`+`btn-copper`/`btn-outline`/`btn-ghost` · `card` · `badge`/`badge-copper`
· `input` · `tm-prompt` (copper **`>_`** eyebrow — matches the logo) · `tm-accent`
· `tm-hairline` · `tm-cursor`.

```html
<p class="tm-prompt badge badge-copper">developer tools</p>
<h1 class="font-display font-semibold">from the <span class="tm-accent">prompt</span></h1>
<button class="btn btn-copper">Deploy</button>
```

Logo/wordmark SVG+PNG assets are in the separate `terminova-brand-v2` package
(logo = bare copper `>_`; the aperture ring is the wordmark's "o").
