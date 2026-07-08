"use client";

import { animate, scrambleText } from "animejs";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { scrambleCharsFor } from "@/lib/scramble";

const CYCLE_INTERVAL_MS = 3200;

/**
 * "From ⟨word⟩ to production." — the static parts decode once on load,
 * the keyword keeps re-scrambling through hero.cyclingWords.
 * SSR renders the final text, so no-JS/crawlers see real copy.
 */
export function HeroHeadline() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const reduced = useReducedMotion();

  const startRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const endRef = useRef<HTMLSpanElement>(null);

  const words = t.raw("cyclingWords") as string[];

  useEffect(() => {
    const wordEl = wordRef.current;
    if (!wordEl) return;

    if (reduced) {
      // Calm fallback: swap the keyword without any scramble.
      let i = 0;
      const id = setInterval(() => {
        i = (i + 1) % words.length;
        wordEl.textContent = words[i];
      }, CYCLE_INTERVAL_MS * 2);
      return () => clearInterval(id);
    }

    const chars = scrambleCharsFor(locale);
    const animations = [startRef.current, endRef.current]
      .filter((el): el is HTMLSpanElement => el !== null)
      .map((el) =>
        animate(el, {
          innerHTML: scrambleText({ chars, override: "" }),
          duration: 1100,
          ease: "outQuint",
        }),
      );

    let i = 0;
    let wordAnimation = animate(wordEl, {
      innerHTML: scrambleText({ chars, override: "" }),
      duration: 1100,
      ease: "outQuint",
    });

    const id = setInterval(() => {
      i = (i + 1) % words.length;
      wordAnimation.revert();
      wordAnimation = animate(wordEl, {
        innerHTML: scrambleText({ text: words[i], chars, cursor: true }),
        duration: 900,
        ease: "outQuint",
      });
    }, CYCLE_INTERVAL_MS);

    return () => {
      clearInterval(id);
      animations.forEach((a) => a.revert());
      wordAnimation.revert();
    };
  }, [locale, reduced, words]);

  return (
    <h1 className="text-display font-display text-balance">
      <span ref={startRef}>{t("headlineStart")}</span>{" "}
      <span ref={wordRef} className="text-primary">
        {words[0]}
      </span>{" "}
      <span ref={endRef}>{t("headlineEnd")}</span>
    </h1>
  );
}
