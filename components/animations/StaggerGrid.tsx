"use client";

import * as React from "react";
import { gsap, useGSAP } from "./gsap";

type StaggerGridProps = {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
};

/**
 * Reveals its direct children (e.g. a grid of cards) with a staggered
 * fade + rise as the grid scrolls into view. Shows final state immediately
 * when the user prefers reduced motion.
 */
export function StaggerGrid({
  children,
  className,
  y = 28,
  duration = 0.6,
  stagger = 0.1,
  start = "top 88%",
}: StaggerGridProps) {
  const scope = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = scope.current;
      if (!el) return;

      const items = gsap.utils.toArray<HTMLElement>(el.children);
      if (items.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(items, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(items, { opacity: 0, y });
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
