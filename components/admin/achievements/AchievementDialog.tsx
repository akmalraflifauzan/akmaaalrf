"use client"

import * as React from "react"
import type { Achievement } from "@prisma/client"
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
import { AchievementForm } from "@/components/admin/achievements/AchievementForm"

export function AchievementDialog({ achievement }: { achievement?: Achievement }) {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          achievement ? (
            <Button variant="outline" size="icon-sm" aria-label="Edit achievement" />
          ) : (
            <Button />
          )
        }
      >
        {achievement ? (
          <HugeiconsIcon icon={PencilEdit02Icon} strokeWidth={2} />
        ) : (
          <>
            <HugeiconsIcon icon={Add01Icon} strokeWidth={2} />
            Add achievement
          </>
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{achievement ? "Edit achievement" : "New achievement"}</DialogTitle>
        </DialogHeader>
        <AchievementForm achievement={achievement} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
