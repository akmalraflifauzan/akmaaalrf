import Image from "next/image";
import type { Project } from "@prisma/client";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  Folder02Icon,
  GithubIcon,
} from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StaggerGrid } from "@/components/animations/StaggerGrid";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group/project-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {project.imageUrl ? (
        <div className="relative aspect-video w-full overflow-hidden bg-surface">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover/project-card:scale-105"
          />
        </div>
      ) : (
        <div className="flex aspect-video w-full items-center justify-center bg-surface">
          <HugeiconsIcon
            icon={Folder02Icon}
            strokeWidth={1.5}
            className="size-10 text-muted-foreground"
          />
        </div>
      )}

      <CardHeader>
        <CardTitle className="text-base">{project.title}</CardTitle>
        <CardDescription className="line-clamp-3">
          {project.description}
        </CardDescription>
      </CardHeader>

      {project.techStack.length > 0 && (
        <CardContent>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      )}

      {(project.demoUrl || project.repoUrl) && (
        <CardFooter className="gap-2">
          {project.demoUrl && (
            <Button
              variant="secondary"
              size="sm"
              render={
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" />
              }
            >
              Demo
              <HugeiconsIcon icon={ArrowUpRight01Icon} strokeWidth={2} />
            </Button>
          )}
          {project.repoUrl && (
            <Button
              variant="outline"
              size="sm"
              render={
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" />
              }
            >
              <HugeiconsIcon icon={GithubIcon} strokeWidth={2} />
              Code
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <h2 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
        Projects
      </h2>

      {projects.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border py-16 text-center">
          <HugeiconsIcon
            icon={Folder02Icon}
            strokeWidth={1.5}
            className="size-8 text-muted-foreground"
          />
          <p className="text-sm text-muted-foreground">
            No projects have been added yet. Check back soon.
          </p>
        </div>
      ) : (
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </StaggerGrid>
      )}
    </section>
  );
}
