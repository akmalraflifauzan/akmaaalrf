"use client"

import * as React from "react"
import { useActionState } from "react"
import type { Project } from "@prisma/client"
import { createProject, updateProject } from "@/app/(admin)/admin/projects/actions"
import { initialActionState } from "@/lib/action-state"
import { FieldError, FormStatusEffect } from "@/components/admin/FormFeedback"
import { SubmitButton } from "@/components/admin/SubmitButton"
import { TagInput } from "@/components/admin/TagInput"
import { ImageUploadField } from "@/components/admin/ImageUploadField"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

export function ProjectForm({
  project,
  onSuccess,
}: {
  project?: Project
  onSuccess?: () => void
}) {
  const action = project ? updateProject : createProject
  const [state, formAction] = useActionState(action, initialActionState)

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <FormStatusEffect state={state} onSuccess={onSuccess} />
      {project ? <input type="hidden" name="id" value={project.id} /> : null}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" defaultValue={project?.title} required />
        <FieldError errors={state.fieldErrors?.title} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={project?.description}
          required
          className="min-h-24"
        />
        <FieldError errors={state.fieldErrors?.description} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Tech stack</Label>
        <TagInput
          name="techStack"
          defaultValue={project?.techStack}
          placeholder="e.g. Next.js, TypeScript"
        />
        <FieldError errors={state.fieldErrors?.techStack} />
      </div>

      <ImageUploadField
        name="image"
        label={project ? "Replace image" : "Image"}
        currentUrl={project?.imageUrl}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="demoUrl">Demo URL</Label>
          <Input
            id="demoUrl"
            name="demoUrl"
            type="url"
            defaultValue={project?.demoUrl ?? ""}
            placeholder="https://..."
          />
          <FieldError errors={state.fieldErrors?.demoUrl} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="repoUrl">Repository URL</Label>
          <Input
            id="repoUrl"
            name="repoUrl"
            type="url"
            defaultValue={project?.repoUrl ?? ""}
            placeholder="https://..."
          />
          <FieldError errors={state.fieldErrors?.repoUrl} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="order">Display order</Label>
          <Input
            id="order"
            name="order"
            type="number"
            defaultValue={project?.order ?? 0}
            className="w-24"
          />
          <FieldError errors={state.fieldErrors?.order} />
        </div>

        <Label className="flex items-center gap-2">
          Featured
          <Switch name="featured" defaultChecked={project?.featured} />
        </Label>
      </div>

      <SubmitButton className="mt-2 self-end" pendingLabel="Saving...">
        {project ? "Save changes" : "Create project"}
      </SubmitButton>
    </form>
  )
}
