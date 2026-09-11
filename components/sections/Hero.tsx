import Image from "next/image";
import type { Profile } from "@prisma/client";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  AiMailIcon,
  AiPhone01Icon,
  ArrowDown01Icon,
  GithubIcon,
  InstagramIcon,
  Linkedin01Icon,
} from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { HeroIntro } from "@/components/animations/HeroIntro";
import { initialsOf } from "@/lib/utils";

export type HeroProfile = Pick<
  Profile,
  | "name"
  | "role"
  | "bio"
  | "photoUrl"
  | "email"
  | "phone"
  | "githubUrl"
  | "instagramUrl"
  | "linkedinUrl"
>;

type ContactLink = {
  href: string;
  icon: IconSvgElement;
  label: string;
  external: boolean;
};

export function Hero({ profile }: { profile: HeroProfile }) {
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
    <HeroIntro
      id="home"
      className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-4 py-20 sm:px-6 md:min-h-[calc(100svh-4rem)] md:flex-row md:items-center md:justify-between md:gap-16 md:py-24 lg:px-8"
    >
      <div className="flex flex-1 flex-col items-start gap-5 text-left">
        <p data-anim="greeting" className="text-sm font-medium text-muted-foreground">
          Hi, I&apos;m
        </p>
        <h1
          data-anim="heading"
          className="font-heading text-4xl leading-tight font-semibold text-foreground sm:text-5xl lg:text-6xl"
        >
          {profile.name}
        </h1>
        <p data-anim="role" className="text-lg font-bold text-accent sm:text-xl">
          {profile.role}
        </p>
        <p
          data-anim="bio"
          className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {profile.bio}
        </p>

        {contacts.length > 0 && (
          <div data-anim="contacts" className="flex flex-wrap items-center gap-2 pt-2">
            {contacts.map((contact) => (
              <Button
                key={contact.label}
                variant="outline"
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

        <Button
          data-anim="cta"
          variant="secondary"
          size="lg"
          className="mt-4"
          render={<a href="#projects" />}
        >
          View Projects
          <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} data-icon="inline-end" />
        </Button>
      </div>

      <div data-anim="photo" className="flex shrink-0 items-center justify-center">
        <div className="flex size-56 items-center justify-center overflow-hidden rounded-2xl bg-surface ring-1 ring-foreground/10 sm:size-72 md:size-80">
          {profile.photoUrl ? (
            <Image
              src={profile.photoUrl}
              alt={profile.name}
              width={320}
              height={320}
              priority
              className="size-full object-cover"
            />
          ) : (
            <span className="font-heading text-6xl font-semibold text-muted-foreground">
              {initialsOf(profile.name)}
            </span>
          )}
        </div>
      </div>
    </HeroIntro>
  );
}
