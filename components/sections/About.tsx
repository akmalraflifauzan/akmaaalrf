import type { Profile } from "@prisma/client";

export type AboutProfile = Pick<Profile, "bio">;

export function About({ profile }: { profile: AboutProfile }) {
  return (
    <section id="about" className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <h2 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
        About Me
      </h2>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {profile.bio
          .split(/\n{2,}/)
          .map((paragraph) => paragraph.trim())
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
      </div>
    </section>
  );
}
