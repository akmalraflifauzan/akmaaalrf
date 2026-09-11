"use client";

import * as React from "react";
import { gsap, useGSAP } from "./gsap";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Distance (px) the section rises from as it fades in. */
  y?: number;
  duration?: number;
  /** ScrollTrigger "start" position for when the reveal fires. */
  start?: string;
};

/**
 * Fades and rises its content in once the wrapped section scrolls into view.
 * Shows the final (visible) state immediately when the user prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  y = 32,
  duration = 0.8,
  start = "top 85%",
}: RevealProps) {
  const scope = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = scope.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(el, { opacity: 0, y });
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration,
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
