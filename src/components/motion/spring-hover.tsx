"use client";

import { useSpringHover } from "@/hooks/use-spring-hover";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** 1 = pure lift, no scale (use for full-width rows). */
  scale?: number;
};

/** Wrapper that gives its content a spring-physics hover lift. */
export function SpringHover({ children, className, scale }: Props) {
  const ref = useSpringHover<HTMLDivElement>(scale);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
