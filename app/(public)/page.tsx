import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getProfile } from "@/lib/data";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { Footer } from "@/components/sections/Footer";
import { Reveal } from "@/components/animations/Reveal";

const FALLBACK_PROFILE = {
  name: "Your Name",
  role: "IT Student",
  bio: "This profile has not been set up yet.",
  photoUrl: null,
  email: null,
  phone: null,
  githubUrl: null,
  instagramUrl: null,
  linkedinUrl: null,
  cvUrl: null,
};

function truncate(text: string, max: number) {
  const clean = text.trim().replace(/\s+/g, " ");
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const resolvedProfile = profile ?? FALLBACK_PROFILE;
  const title = `${resolvedProfile.name} — ${resolvedProfile.role}`;
  const description = truncate(resolvedProfile.bio, 160);

  return {
    title: { absolute: title },
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default async function Home() {
  const [profile, projects, achievements] = await Promise.all([
    getProfile(),
    prisma.project.findMany({
      orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
    }),
    prisma.achievement.findMany({
      orderBy: [{ order: "asc" }, { date: "desc" }],
    }),
  ]);

  const resolvedProfile = profile ?? FALLBACK_PROFILE;

  return (
    <>
      <Navbar name={resolvedProfile.name} />
      <main className="flex flex-1 flex-col">
        <Hero profile={resolvedProfile} />
        <Reveal>
          <About profile={resolvedProfile} />
        </Reveal>
        <Reveal>
          <Projects projects={projects} />
        </Reveal>
        <Reveal>
          <Achievements achievements={achievements} cvUrl={resolvedProfile.cvUrl} />
        </Reveal>
      </main>
      <Reveal className="mt-auto">
        <Footer profile={resolvedProfile} />
      </Reveal>
    </>
  );
}
