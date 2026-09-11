import type { z } from "zod"

export type ActionState = {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Record<string, string[]>
}

export const initialActionState: ActionState = { status: "idle" }

export function fieldErrorsFromZod(error: z.ZodError): Record<string, string[]> {
  return error.flatten().fieldErrors as Record<string, string[]>
}
