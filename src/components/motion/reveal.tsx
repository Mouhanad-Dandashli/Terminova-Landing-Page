"use client";

import { animate, onScroll, stagger } from "animejs";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Delay between children in ms (staggered entrance). */
  staggerMs?: number;
};

/**
 * Scroll-triggered entrance: fades and lifts the direct children of the
 * wrapper as the section enters the viewport. No-ops under reduced motion.
 */
export function Reveal({ children, className, staggerMs = 90 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const targets = Array.from(el.children);
    if (targets.length === 0) return;

    const animation = animate(targets, {
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 800,
      ease: "outQuint",
      delay: stagger(staggerMs),
      autoplay: onScroll({
        target: el,
        enter: "bottom-=64 top",
      }),
    });

    return () => {
      animation.revert();
    };
  }, [reduced, staggerMs]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
