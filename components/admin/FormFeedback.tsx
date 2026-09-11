"use client"

import * as React from "react"
import { toast } from "sonner"
import type { ActionState } from "@/lib/action-state"

export function FormStatusEffect({
  state,
  onSuccess,
}: {
  state: ActionState
  onSuccess?: () => void
}) {
  React.useEffect(() => {
    if (state.status === "success") {
      toast.success(state.message ?? "Saved.")
      onSuccess?.()
    } else if (state.status === "error") {
      toast.error(state.message ?? "Something went wrong.")
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  return null
}

export function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null
  return <p className="text-[0.625rem] text-destructive">{errors[0]}</p>
}
