"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  pulse: number;
  glyph: string;
};

const GLYPHS = [">_", ">", "_", "△"];

function createParticles(width: number, height: number): Particle[] {
  const count = Math.min(160, Math.max(40, Math.floor((width * height) / 18000)));
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 12,
    vy: (Math.random() - 0.5) * 8,
    size: 8 + Math.random() * 10,
    opacity: 0.08 + Math.random() * 0.32,
    pulse: Math.random() * Math.PI * 2,
    glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
  }));
}

/**
 * Procedural copper glyph field (>_ / triangles) behind the hero.
 * Flat brand color only — depth comes from opacity and size variance.
 * Pauses offscreen and when the tab is hidden; renders one static frame
 * under reduced motion.
 */
export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let particles: Particle[] = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let width = 0;
    let height = 0;

    const brandColor = () =>
      getComputedStyle(canvas).getPropertyValue("color").trim() || "#c46a38";
    let color = brandColor();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
      color = brandColor();
      if (reduced) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      for (const p of particles) {
        ctx.globalAlpha = p.opacity * (0.75 + 0.25 * Math.sin(p.pulse));
        if (p.glyph === "△") {
          const r = p.size * 0.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - r);
          ctx.lineTo(p.x + r, p.y + r);
          ctx.lineTo(p.x - r, p.y + r);
          ctx.closePath();
          ctx.stroke();
        } else {
          ctx.font = `${p.size}px var(--font-jetbrains-mono), monospace`;
          ctx.fillText(p.glyph, p.x, p.y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.pulse += dt;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Re-read the brand color when the theme class flips.
    const themeObserver = new MutationObserver(() => {
      color = brandColor();
      if (reduced) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`text-primary ${className ?? ""}`}
    />
  );
}
