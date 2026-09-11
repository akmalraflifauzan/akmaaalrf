"use client"

import { useActionState } from "react"
import type { Achievement } from "@prisma/client"
import {
  createAchievement,
  updateAchievement,
} from "@/app/(admin)/admin/achievements/actions"
import { initialActionState } from "@/lib/action-state"
import { FieldError, FormStatusEffect } from "@/components/admin/FormFeedback"
import { SubmitButton } from "@/components/admin/SubmitButton"
import { ImageUploadField } from "@/components/admin/ImageUploadField"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

function toDateInputValue(date?: Date) {
  if (!date) return ""
  return new Date(date).toISOString().slice(0, 10)
}

export function AchievementForm({
  achievement,
  onSuccess,
}: {
  achievement?: Achievement
  onSuccess?: () => void
}) {
  const action = achievement ? updateAchievement : createAchievement
  const [state, formAction] = useActionState(action, initialActionState)

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <FormStatusEffect state={state} onSuccess={onSuccess} />
      {achievement ? <input type="hidden" name="id" value={achievement.id} /> : null}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" defaultValue={achievement?.title} required />
        <FieldError errors={state.fieldErrors?.title} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="issuer">Issuer</Label>
          <Input id="issuer" name="issuer" defaultValue={achievement?.issuer} required />
          <FieldError errors={state.fieldErrors?.issuer} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            name="date"
            type="date"
            defaultValue={toDateInputValue(achievement?.date)}
            required
          />
          <FieldError errors={state.fieldErrors?.date} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={achievement?.description ?? ""}
          className="min-h-20"
        />
        <FieldError errors={state.fieldErrors?.description} />
      </div>

      <ImageUploadField
        name="image"
        label={achievement ? "Replace image / certificate" : "Image / certificate"}
        currentUrl={achievement?.imageUrl}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            name="category"
            defaultValue={achievement?.category ?? ""}
            placeholder="e.g. Certification, Competition"
          />
          <FieldError errors={state.fieldErrors?.category} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="order">Display order</Label>
          <Input
            id="order"
            name="order"
            type="number"
            defaultValue={achievement?.order ?? 0}
          />
          <FieldError errors={state.fieldErrors?.order} />
        </div>
      </div>

      <SubmitButton className="mt-2 self-end" pendingLabel="Saving...">
        {achievement ? "Save changes" : "Create achievement"}
      </SubmitButton>
    </form>
  )
}
