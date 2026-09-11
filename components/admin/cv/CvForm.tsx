"use client"

import * as React from "react"
import { useActionState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import { Delete02Icon, Doc01Icon, Loading03Icon } from "@hugeicons/core-free-icons"
import { uploadCv, deleteCv } from "@/app/(admin)/admin/cv/actions"
import { initialActionState } from "@/lib/action-state"
import { FormStatusEffect } from "@/components/admin/FormFeedback"
import { SubmitButton } from "@/components/admin/SubmitButton"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

function DeleteCvButton() {
  const [open, setOpen] = React.useState(false)
  const [pending, startTransition] = React.useTransition()
  const router = useRouter()

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteCv()
      if (result.status === "success") {
        toast.success("CV removed.")
        setOpen(false)
        router.refresh()
      } else {
        toast.error(result.message ?? "Failed to remove CV.")
      }
    })
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
        <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />
        Remove CV
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove the current CV?</AlertDialogTitle>
          <AlertDialogDescription>
            This deletes the file from Cloudinary and hides the Download CV
            button on the public site until a new one is uploaded.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
          <Button
            variant="destructive"
            disabled={pending}
            onClick={(event) => {
              event.preventDefault()
              handleDelete()
            }}
          >
            {pending ? (
              <HugeiconsIcon icon={Loading03Icon} strokeWidth={2} className="animate-spin" />
            ) : null}
            Remove
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export function CvForm({ cvUrl }: { cvUrl: string | null }) {
  const [state, formAction] = useActionState(uploadCv, initialActionState)
  const inputId = React.useId()
  const formRef = React.useRef<HTMLFormElement>(null)
  const router = useRouter()

  return (
    <div className="flex max-w-xl flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Current CV</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {cvUrl ? (
            <div className="flex items-center justify-between gap-4 rounded-lg border border-border p-3">
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-2 text-sm font-medium text-foreground hover:text-accent-text"
              >
                <HugeiconsIcon icon={Doc01Icon} strokeWidth={2} className="size-4 shrink-0" />
                <span className="truncate">View current CV</span>
              </a>
              <DeleteCvButton />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No CV has been uploaded yet. The Download CV button is hidden on
              the public site until one is added.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{cvUrl ? "Replace CV" : "Upload CV"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="flex flex-col gap-3">
            <FormStatusEffect
              state={state}
              onSuccess={() => {
                formRef.current?.reset()
                router.refresh()
              }}
            />
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={inputId}>PDF file</Label>
              <Input id={inputId} name="cv" type="file" accept="application/pdf" required />
              <p className="text-[0.625rem] text-muted-foreground">
                PDF only, up to 10MB.
              </p>
            </div>
            <SubmitButton className="self-end" pendingLabel="Uploading...">
              {cvUrl ? "Replace CV" : "Upload CV"}
            </SubmitButton>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
