"use client";

import { animate, createDrawable, onScroll } from "animejs";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Vertical hairline that draws itself in as it scrolls into view
 * (anime.js createDrawable). Stays fully drawn under reduced motion.
 */
export function DrawLine({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const line = el.querySelector("line");
    if (!line) return;

    const [drawable] = createDrawable(line);
    const animation = animate(drawable, {
      draw: ["0 0", "0 1"],
      duration: 1800,
      ease: "inOutQuad",
      autoplay: onScroll({
        target: el,
        enter: "bottom-=64 top",
      }),
    });

    return () => {
      animation.revert();
    };
  }, [reduced]);

  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 2 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <line
        x1="1"
        y1="0"
        x2="1"
        y2="100"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
