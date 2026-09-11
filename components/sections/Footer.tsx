import type { Profile } from "@prisma/client";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  AiMailIcon,
  AiPhone01Icon,
  GithubIcon,
  InstagramIcon,
  Linkedin01Icon,
} from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";

export type FooterProfile = Pick<
  Profile,
  "name" | "email" | "phone" | "githubUrl" | "instagramUrl" | "linkedinUrl"
>;

type ContactLink = {
  href: string;
  icon: IconSvgElement;
  label: string;
  external: boolean;
};

export function Footer({ profile }: { profile: FooterProfile }) {
  const contacts: ContactLink[] = [
    profile.githubUrl && {
      href: profile.githubUrl,
      icon: GithubIcon,
      label: "GitHub",
      external: true,
    },
    profile.instagramUrl && {
      href: profile.instagramUrl,
      icon: InstagramIcon,
      label: "Instagram",
      external: true,
    },
    profile.linkedinUrl && {
      href: profile.linkedinUrl,
      icon: Linkedin01Icon,
      label: "LinkedIn",
      external: true,
    },
    profile.email && {
      href: `mailto:${profile.email}`,
      icon: AiMailIcon,
      label: "Email",
      external: false,
    },
    profile.phone && {
      href: `tel:${profile.phone}`,
      icon: AiPhone01Icon,
      label: "Phone",
      external: false,
    },
  ].filter((c): c is ContactLink => Boolean(c));

  return (
    <footer id="contact" className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 lg:px-8">
        {contacts.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {contacts.map((contact) => (
              <Button
                key={contact.label}
                variant="ghost"
                size="icon-sm"
                aria-label={contact.label}
                render={
                  <a
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={contact.external ? "noopener noreferrer" : undefined}
                  />
                }
              >
                <HugeiconsIcon icon={contact.icon} strokeWidth={2} />
              </Button>
            ))}
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <a
          href="/login"
          className="text-xs text-muted-foreground/60 transition-colors hover:text-muted-foreground"
        >
          Admin
        </a>
      </div>
    </footer>
  );
}
