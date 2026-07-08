"use client";

import { animate, onScroll, splitText, stagger } from "animejs";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Props = {
  children: string;
  className?: string;
};

/**
 * Word-level scroll reveal for display headings. Splits by word only —
 * character splits would break Arabic letter shaping. Renders a plain
 * heading under reduced motion.
 */
export function SplitHeading({ children, className }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const splitter = splitText(el, { words: true, chars: false, lines: false });
    const animation = animate(splitter.words, {
      opacity: [0, 1],
      translateY: ["0.5em", "0em"],
      duration: 700,
      ease: "outQuint",
      delay: stagger(55),
      autoplay: onScroll({
        target: el,
        enter: "bottom-=64 top",
      }),
    });

    return () => {
      animation.revert();
      splitter.revert();
    };
  }, [reduced, children]);

  return (
    <h2 ref={ref} className={className}>
      {children}
    </h2>
  );
}
