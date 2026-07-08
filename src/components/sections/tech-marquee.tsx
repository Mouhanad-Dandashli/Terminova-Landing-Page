import { useTranslations } from "next-intl";

/**
 * Slow mono ticker of stack vocabulary — a section divider with motion
 * texture. Deliberately LTR in both locales (code is code, like the
 * terminal); the accessible name is localized instead. CSS-only animation,
 * static under reduced motion.
 */
const ITEMS = [
  "AI agents",
  "LLM pipelines",
  "Next.js",
  "TypeScript",
  "React Native",
  "design systems",
  "Postgres",
  "CI/CD",
  "observability",
  "prompt engineering",
];

export function TechMarquee() {
  const t = useTranslations("marquee");

  const row = (
    <>
      {ITEMS.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="px-6 font-mono text-sm uppercase tracking-[0.18em] text-muted-foreground/70 md:px-10">
            {item}
          </span>
          <span className="font-mono text-sm font-bold text-primary/50" aria-hidden>
            &gt;_
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div role="marquee" aria-label={t("label")} className="border-y border-border/60 py-5">
      <div className="tm-marquee">
        <div className="tm-marquee-track">
          <div className="flex shrink-0">{row}</div>
          <div className="flex shrink-0" aria-hidden>
            {row}
          </div>
        </div>
      </div>
    </div>
  );
}
