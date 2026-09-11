"use client"

import Image from "next/image"
import type { Project } from "@prisma/client"
import { HugeiconsIcon } from "@hugeicons/react"
import { Folder02Icon, StarIcon } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ProjectDialog } from "@/components/admin/projects/ProjectDialog"
import { deleteProject } from "@/app/(admin)/admin/projects/actions"
import { DeleteButton } from "@/components/admin/DeleteButton"

export function ProjectsTable({ projects }: { projects: Project[] }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {projects.length} project{projects.length === 1 ? "" : "s"}
        </p>
        <ProjectDialog />
      </div>

      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-16 text-center">
          <HugeiconsIcon icon={Folder02Icon} strokeWidth={1.5} className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No projects yet.</p>
        </div>
      ) : (
        <div className="rounded-lg border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-14"></TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Tech stack</TableHead>
                <TableHead>Order</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-md bg-surface">
                      {project.imageUrl ? (
                        <Image
                          src={project.imageUrl}
                          alt={project.title}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <HugeiconsIcon
                          icon={Folder02Icon}
                          strokeWidth={1.5}
                          className="absolute inset-0 m-auto size-4 text-muted-foreground"
                        />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-56">
                    <div className="flex items-center gap-1.5 font-medium text-foreground">
                      {project.featured && (
                        <HugeiconsIcon
                          icon={StarIcon}
                          strokeWidth={2}
                          className="size-3 text-accent"
                        />
                      )}
                      <span className="truncate">{project.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-64">
                    <div className="flex flex-wrap gap-1">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                      {project.techStack.length > 3 && (
                        <Badge variant="ghost">+{project.techStack.length - 3}</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{project.order}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <ProjectDialog project={project} />
                      <DeleteButton
                        id={project.id}
                        itemLabel="Project"
                        action={deleteProject}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
