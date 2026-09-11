"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Menu01Icon,
  Moon01Icon,
  Sun01Icon,
} from "@hugeicons/core-free-icons";
import { cn, initialsOf } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollTrigger, useGSAP } from "@/components/animations/gsap";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;

const SECTION_IDS = ["home", ...NAV_LINKS.map((link) => link.href.slice(1))];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <HugeiconsIcon icon={Sun01Icon} strokeWidth={2} className="hidden dark:block" />
      <HugeiconsIcon icon={Moon01Icon} strokeWidth={2} className="dark:hidden" />
    </Button>
  );
}

function Logo({ name }: { name: string }) {
  const initials = initialsOf(name);

  return (
    <a
      href="#home"
      className="flex items-center gap-0.5 font-heading text-lg font-semibold tracking-tight text-foreground"
    >
      {initials}
      <span className="text-accent">.</span>
    </a>
  );
}

export function Navbar({ name }: { name: string }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("home");

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "#home",
      start: "bottom top",
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (self.isActive) setActiveSection(id);
        },
      });
    });
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo name={name} />

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:text-accent-text",
                activeSection === link.href.slice(1)
                  ? "text-accent-text"
                  : "text-foreground/80"
              )}
            >
              {link.label}
            </a>
          ))}
          <div className="ml-2 border-l border-border pl-2">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger
              render={<Button variant="ghost" size="icon-sm" aria-label="Open menu" />}
            >
              <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-6">
                {NAV_LINKS.map((link) => (
                  <SheetClose key={link.href} render={<a href={link.href} />}>
                    <span
                      className={cn(
                        "block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
                        activeSection === link.href.slice(1)
                          ? "text-accent-text"
                          : "text-foreground"
                      )}
                    >
                      {link.label}
                    </span>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
