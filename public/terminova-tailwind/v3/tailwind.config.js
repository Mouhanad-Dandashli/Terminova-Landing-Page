/** @type {import('tailwindcss').Config} */
/* TERMINOVA v2 — Tailwind v3 config. Pair with ./terminova.css (vars + components). */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{html,js,ts,jsx,tsx,vue,svelte,mdx}"],
  theme: { extend: {
    colors: {
      obsidian:{950:"#080706",900:"#0c0a09",800:"#141110",700:"#1e1916",600:"#2a231d"},
      copper:{50:"#f7e7db",100:"#ecc7ac",200:"#e0a985",300:"#d98a5a",400:"#ce7a45",500:"#c46a38",600:"#a8541f",700:"#8a4319",800:"#6e3413",900:"#532610"},
      cream:"#f4eee1", sand:"#6e655a",
      canvas:"var(--color-canvas)", surface:"var(--color-surface)", "surface-2":"var(--color-surface-2)",
      ink:"var(--color-ink)", muted:"var(--color-muted)", line:"var(--color-line)",
      accent:"var(--color-accent)", "accent-fg":"var(--color-accent-fg)", ring:"var(--color-ring)",
    },
    fontFamily:{
      display:['"Space Grotesk"',"ui-sans-serif","system-ui","sans-serif"],
      sans:['"Space Grotesk"',"ui-sans-serif","system-ui","sans-serif"],
      mono:['"JetBrains Mono"',"ui-monospace","SFMono-Regular","monospace"],
      arabic:['"Cairo"',"ui-sans-serif","system-ui","sans-serif"],
    },
    borderRadius:{xs:"6px",sm:"10px",md:"14px",lg:"20px",xl:"28px"},
    boxShadow:{
      elevate:"0 1px 2px rgb(12 10 9 / .06), 0 8px 24px -12px rgb(12 10 9 / .18)",
      copper:"0 8px 24px -12px rgb(168 84 31 / .45)",
    },
  }},
  plugins: [],
};
