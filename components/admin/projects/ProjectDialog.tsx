"use client"

import * as React from "react"
import type { Project } from "@prisma/client"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ProjectForm } from "@/components/admin/projects/ProjectForm"

export function ProjectDialog({ project }: { project?: Project }) {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          project ? (
            <Button variant="outline" size="icon-sm" aria-label="Edit project" />
          ) : (
            <Button />
          )
        }
      >
        {project ? (
          <HugeiconsIcon icon={PencilEdit02Icon} strokeWidth={2} />
        ) : (
          <>
            <HugeiconsIcon icon={Add01Icon} strokeWidth={2} />
            Add project
          </>
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{project ? "Edit project" : "New project"}</DialogTitle>
        </DialogHeader>
        <ProjectForm project={project} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
