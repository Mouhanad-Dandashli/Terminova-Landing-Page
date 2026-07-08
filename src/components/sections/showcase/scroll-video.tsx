"use client";

import { createScope, onScroll, utils } from "animejs";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Props = {
  src: string;
  poster: string;
  /** Progress labels shown under the frame; highlighted as the playhead passes. */
  beats: string[];
  videoLabel: string;
  children?: React.ReactNode;
};

/**
 * Scroll-scrubbed showcase. On md+ the stage pins for the runway's height and
 * scroll progress drives the video playhead — the video never plays on its
 * own, so it must be encoded all-keyframe (see scripts/encode-showcase.mjs).
 * Below md it degrades to autoplay-while-in-view; under reduced motion the
 * poster stands alone with every beat visible.
 */
export function ScrollVideo({ src, poster, beats, videoLabel, children }: Props) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [activeBeat, setActiveBeat] = useState(0);

  useEffect(() => {
    const runway = runwayRef.current;
    const video = videoRef.current;
    if (!runway || !video || reduced) return;

    const onTime = () => {
      if (!video.duration) return;
      setActiveBeat(
        Math.min(
          beats.length - 1,
          Math.floor((video.currentTime / video.duration) * beats.length),
        ),
      );
    };
    video.addEventListener("timeupdate", onTime);

    const scope = createScope({
      mediaQueries: { desktop: "(min-width: 768px)" },
    });
    scope.add(() => {
      if (scope.matches.desktop) {
        video.pause();
        // Scroll owns the playhead: runway progress → damped currentTime.
        let target = 0;
        let current = -1;
        const observer = onScroll({
          target: runway,
          enter: "top top",
          leave: "bottom bottom",
          onUpdate: (ob) => {
            target = ob.progress;
          },
        });
        let raf = requestAnimationFrame(function tick() {
          raf = requestAnimationFrame(tick);
          if (video.readyState < 1 || !video.duration) return;
          current = current < 0 ? target : current + (target - current) * 0.16;
          const t = utils.clamp(current, 0, 1) * (video.duration - 0.05);
          if (Math.abs(video.currentTime - t) > 1 / 60) video.currentTime = t;
        });
        return () => {
          cancelAnimationFrame(raf);
          observer.revert();
        };
      }

      video.loop = true;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) void video.play().catch(() => {});
          else video.pause();
        },
        { threshold: 0.35 },
      );
      io.observe(video);
      return () => {
        io.disconnect();
        video.pause();
      };
    });

    return () => {
      video.removeEventListener("timeupdate", onTime);
      scope.revert();
    };
  }, [beats.length, reduced]);

  const pinned = !reduced;

  return (
    <div ref={runwayRef} className={pinned ? "md:h-[300vh]" : undefined}>
      <div
        className={
          pinned
            ? "py-24 md:sticky md:top-0 md:flex md:h-screen md:items-center md:pb-0 md:pt-16"
            : "py-24 md:py-36"
        }
      >
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
          {children}

          <div className="relative w-full overflow-hidden rounded-lg border border-copper-500/25 bg-obsidian-950 shadow-copper">
            <video
              ref={videoRef}
              src={src}
              poster={poster}
              muted
              playsInline
              preload={reduced ? "metadata" : "auto"}
              aria-label={videoLabel}
              className="aspect-video max-h-[56svh] w-full object-cover"
            />
          </div>

          <ol className="mt-6 flex items-center justify-center gap-8 md:gap-14">
            {beats.map((beat, i) => (
              <li
                key={beat}
                className={`font-mono text-sm uppercase tracking-[0.14em] transition-all duration-500 ${
                  reduced || i === activeBeat
                    ? "text-primary opacity-100"
                    : "text-muted-foreground opacity-40"
                }`}
              >
                <span className="me-2 font-bold" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {beat}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
