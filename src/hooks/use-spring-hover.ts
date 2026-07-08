"use client";

import { animate, spring, utils } from "animejs";
import { useEffect, useRef } from "react";

/**
 * Spring-physics hover lift. Attaches only on fine-pointer devices and
 * no-ops under reduced motion. `scale: 1` gives a pure lift — right for
 * full-width rows where any scale reads as layout shift.
 */
export function useSpringHover<T extends HTMLElement>(scale = 1.015) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lift = () =>
      animate(el, {
        scale,
        translateY: -4,
        ease: spring({ stiffness: 320, damping: 16 }),
      });
    const settle = () =>
      animate(el, {
        scale: 1,
        translateY: 0,
        ease: spring({ stiffness: 220, damping: 18 }),
      });

    el.addEventListener("pointerenter", lift);
    el.addEventListener("pointerleave", settle);
    return () => {
      el.removeEventListener("pointerenter", lift);
      el.removeEventListener("pointerleave", settle);
      utils.remove(el);
    };
  }, [scale]);

  return ref;
}
