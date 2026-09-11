"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/admin-guard"
import { deleteAsset, uploadRaw } from "@/lib/cloudinary"
import { cvFileSchema } from "@/lib/validations"
import { type ActionState } from "@/lib/action-state"

function revalidateCvPaths() {
  revalidatePath("/")
  revalidatePath("/admin/cv")
  revalidatePath("/admin")
}

export async function uploadCv(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin()

  const fileEntry = formData.get("cv")
  const parsed = cvFileSchema.safeParse(fileEntry)
  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid file.",
    }
  }

  const existing = await prisma.profile.findFirst()
  const uploaded = await uploadRaw(parsed.data, { folder: "portfolio/cv" })

  try {
    if (existing) {
      await prisma.profile.update({
        where: { id: existing.id },
        data: { cvUrl: uploaded.secureUrl, cvId: uploaded.publicId },
      })
    } else {
      await prisma.profile.create({
        data: {
          name: "Your Name",
          role: "IT Student",
          bio: "This profile has not been set up yet.",
          cvUrl: uploaded.secureUrl,
          cvId: uploaded.publicId,
        },
      })
    }
  } catch {
    await deleteAsset(uploaded.publicId, "raw").catch(() => {})
    return { status: "error", message: "Failed to save the CV." }
  }

  if (existing?.cvId) {
    await deleteAsset(existing.cvId, "raw").catch(() => {})
  }

  revalidateCvPaths()
  return { status: "success", message: "CV uploaded." }
}

export async function deleteCv(): Promise<{
  status: "success" | "error"
  message?: string
}> {
  await requireAdmin()

  const existing = await prisma.profile.findFirst()
  if (!existing?.cvId) {
    return { status: "error", message: "No CV to delete." }
  }

  await prisma.profile.update({
    where: { id: existing.id },
    data: { cvUrl: null, cvId: null },
  })

  await deleteAsset(existing.cvId, "raw").catch(() => {})

  revalidateCvPaths()
  return { status: "success" }
}
