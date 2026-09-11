"use client"

import { useActionState } from "react"
import type { Profile } from "@prisma/client"
import { updateProfile } from "@/app/(admin)/admin/profile/actions"
import { initialActionState } from "@/lib/action-state"
import { FieldError, FormStatusEffect } from "@/components/admin/FormFeedback"
import { SubmitButton } from "@/components/admin/SubmitButton"
import { ImageUploadField } from "@/components/admin/ImageUploadField"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ProfileForm({ profile }: { profile: Profile | null }) {
  const [state, formAction] = useActionState(updateProfile, initialActionState)

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <FormStatusEffect state={state} />

      <Card>
        <CardHeader>
          <CardTitle>Basic info</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" defaultValue={profile?.name} required />
              <FieldError errors={state.fieldErrors?.name} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="role">Role</Label>
              <Input id="role" name="role" defaultValue={profile?.role} required />
              <FieldError errors={state.fieldErrors?.role} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              name="bio"
              defaultValue={profile?.bio}
              required
              className="min-h-32"
            />
            <FieldError errors={state.fieldErrors?.bio} />
          </div>

          <ImageUploadField
            name="photo"
            label="Portrait photo"
            currentUrl={profile?.photoUrl}
            aspect="aspect-square"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              defaultValue={profile?.email ?? ""}
            />
            <FieldError errors={state.fieldErrors?.email} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" defaultValue={profile?.phone ?? ""} />
            <FieldError errors={state.fieldErrors?.phone} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="githubUrl">GitHub URL</Label>
            <Input
              id="githubUrl"
              name="githubUrl"
              type="url"
              defaultValue={profile?.githubUrl ?? ""}
              placeholder="https://github.com/..."
            />
            <FieldError errors={state.fieldErrors?.githubUrl} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="instagramUrl">Instagram URL</Label>
            <Input
              id="instagramUrl"
              name="instagramUrl"
              type="url"
              defaultValue={profile?.instagramUrl ?? ""}
              placeholder="https://instagram.com/..."
            />
            <FieldError errors={state.fieldErrors?.instagramUrl} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
            <Input
              id="linkedinUrl"
              name="linkedinUrl"
              type="url"
              defaultValue={profile?.linkedinUrl ?? ""}
              placeholder="https://linkedin.com/in/..."
            />
            <FieldError errors={state.fieldErrors?.linkedinUrl} />
          </div>
        </CardContent>
      </Card>

      <SubmitButton className="self-end" pendingLabel="Saving...">
        Save profile
      </SubmitButton>
    </form>
  )
}
