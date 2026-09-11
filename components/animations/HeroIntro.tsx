"use client";

import * as React from "react";
import { gsap, useGSAP } from "./gsap";

/**
 * Plays a one-time entrance timeline for hero content on mount, staggering
 * elements tagged with `data-anim="<name>"` inside this wrapper. Renders the
 * final (visible) state immediately when the user prefers reduced motion.
 */
export function HeroIntro({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const scope = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = scope.current;
      if (!el) return;

      const greeting = el.querySelectorAll<HTMLElement>('[data-anim="greeting"]');
      const heading = el.querySelectorAll<HTMLElement>('[data-anim="heading"]');
      const role = el.querySelectorAll<HTMLElement>('[data-anim="role"]');
      const bio = el.querySelectorAll<HTMLElement>('[data-anim="bio"]');
      const contacts = el.querySelectorAll<HTMLElement>('[data-anim="contacts"] > *');
      const cta = el.querySelectorAll<HTMLElement>('[data-anim="cta"]');
      const photo = el.querySelectorAll<HTMLElement>('[data-anim="photo"]');

      const textGroups = [greeting, heading, role, bio, contacts, cta];
      const all = [...textGroups.flatMap((group) => Array.from(group)), ...Array.from(photo)];
      if (all.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(all, { opacity: 1, y: 0, scale: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(textGroups.flatMap((group) => Array.from(group)), { opacity: 0, y: 24 });
        gsap.set(photo, { opacity: 0, scale: 0.92 });

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.to(greeting, { opacity: 1, y: 0, duration: 0.5 })
          .to(heading, { opacity: 1, y: 0, duration: 0.7 }, "-=0.3")
          .to(role, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
          .to(bio, { opacity: 1, y: 0, duration: 0.6 }, "-=0.35")
          .to(contacts, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, "-=0.3")
          .to(cta, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
          .to(photo, { opacity: 1, scale: 1, duration: 0.8 }, "-=0.6");
      });
    },
    { scope }
  );

  return (
    <section ref={scope} id={id} className={className}>
      {children}
    </section>
  );
}
