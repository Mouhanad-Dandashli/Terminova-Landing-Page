"use client";

import { createTimeline, utils } from "animejs";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { TERMINAL_SCRIPT, type TerminalLine } from "@/lib/terminal-script";

const TYPE_MS = 42;
const OUTPUT_PAUSE_MS = 500;
const STEP_PAUSE_MS = 1400;
const LOOP_PAUSE_MS = 3600;

type RenderedLine = TerminalLine & { done: boolean };

/**
 * Astro-style terminal, re-skinned copper-on-obsidian. An anime.js timeline
 * types through the four process steps once the section scrolls into view,
 * then loops. Always LTR — shells don't mirror. Reduced motion renders the
 * full script.
 */
export function TerminalWindow({
  onStepChange,
}: {
  onStepChange?: (step: number) => void;
}) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<RenderedLine[]>([]);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    if (reduced) {
      // Full script is rendered directly (see below); just settle the steps.
      onStepChange?.(TERMINAL_SCRIPT.length - 1);
      return;
    }

    const tl = createTimeline({ loop: true, defaults: { ease: "linear" } });

    tl.call(() => setLines([]), 0);
    TERMINAL_SCRIPT.forEach((stepLines, step) => {
      tl.call(() => onStepChange?.(step), step === 0 ? undefined : `+=${STEP_PAUSE_MS}`);
      for (const line of stepLines) {
        if (line.kind === "command") {
          const caret = { chars: 0 };
          tl.add(caret, {
            chars: line.text.length,
            duration: line.text.length * TYPE_MS,
            modifier: utils.round(0),
            onBegin: () =>
              setLines((prev) => [...prev, { ...line, text: "", done: false }]),
            onUpdate: () =>
              setLines((prev) => [
                ...prev.slice(0, -1),
                {
                  ...line,
                  text: line.text.slice(0, caret.chars),
                  done: caret.chars === line.text.length,
                },
              ]),
          });
        } else {
          tl.call(
            () => setLines((prev) => [...prev, { ...line, done: true }]),
            `+=${OUTPUT_PAUSE_MS}`,
          );
        }
      }
    });
    // Trailing no-op call stretches the timeline so each loop ends on a hold.
    tl.call(() => {}, `+=${STEP_PAUSE_MS + LOOP_PAUSE_MS}`);

    return () => {
      tl.revert();
    };
  }, [started, reduced, onStepChange]);

  const shownLines: RenderedLine[] =
    reduced && started
      ? TERMINAL_SCRIPT.flat().map((line) => ({ ...line, done: true }))
      : lines;

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="overflow-hidden rounded-lg border border-copper-500/25 bg-obsidian-950 shadow-copper"
    >
      <div className="flex items-center gap-2 border-b border-copper-500/15 px-4 py-3">
        <span className="size-2.5 rounded-full bg-copper-500/60" aria-hidden />
        <span className="size-2.5 rounded-full bg-copper-500/35" aria-hidden />
        <span className="size-2.5 rounded-full bg-copper-500/20" aria-hidden />
        <span className="ms-3 font-mono text-xs text-cream/40">
          terminova — zsh
        </span>
      </div>
      <div className="min-h-72 p-5 font-mono text-sm leading-7">
        {shownLines.map((line, i) => (
          <div key={i} className="flex gap-2">
            {line.kind === "command" ? (
              <>
                <span className="shrink-0 font-bold text-copper-500">
                  &gt;_
                </span>
                <span
                  className={`text-cream ${!line.done && i === shownLines.length - 1 ? "tm-cursor" : ""}`}
                >
                  {line.text}
                </span>
              </>
            ) : (
              <span className="text-cream/60">{line.text}</span>
            )}
          </div>
        ))}
        {shownLines.length === 0 && (
          <div className="flex gap-2">
            <span className="shrink-0 font-bold text-copper-500">&gt;_</span>
            <span className="tm-cursor" />
          </div>
        )}
      </div>
    </div>
  );
}
