"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/admin-guard"
import { deleteAsset, uploadImage } from "@/lib/cloudinary"
import { achievementSchema, imageFileSchema } from "@/lib/validations"
import {
  fieldErrorsFromZod,
  type ActionState,
} from "@/lib/action-state"

function parseAchievementForm(formData: FormData) {
  return achievementSchema.safeParse({
    title: formData.get("title"),
    issuer: formData.get("issuer"),
    date: formData.get("date"),
    description: formData.get("description"),
    category: formData.get("category"),
    order: formData.get("order"),
  })
}

function revalidateAchievementPaths() {
  revalidatePath("/")
  revalidatePath("/admin/achievements")
  revalidatePath("/admin")
}

export async function createAchievement(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin()

  const parsed = parseAchievementForm(formData)
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below.",
      fieldErrors: fieldErrorsFromZod(parsed.error),
    }
  }

  const imageEntry = formData.get("image")
  let image: { secureUrl: string; publicId: string } | null = null

  if (imageEntry instanceof File && imageEntry.size > 0) {
    const imageParsed = imageFileSchema.safeParse(imageEntry)
    if (!imageParsed.success) {
      return {
        status: "error",
        message: imageParsed.error.issues[0]?.message ?? "Invalid image.",
      }
    }
    image = await uploadImage(imageParsed.data, { folder: "portfolio/achievements" })
  }

  try {
    await prisma.achievement.create({
      data: {
        ...parsed.data,
        imageUrl: image?.secureUrl,
        imageId: image?.publicId,
      },
    })
  } catch {
    if (image) await deleteAsset(image.publicId, "image").catch(() => {})
    return { status: "error", message: "Failed to create achievement." }
  }

  revalidateAchievementPaths()
  return { status: "success", message: "Achievement created." }
}

export async function updateAchievement(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin()

  const id = formData.get("id")
  if (typeof id !== "string" || !id) {
    return { status: "error", message: "Missing achievement id." }
  }

  const existing = await prisma.achievement.findUnique({ where: { id } })
  if (!existing) {
    return { status: "error", message: "Achievement not found." }
  }

  const parsed = parseAchievementForm(formData)
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below.",
      fieldErrors: fieldErrorsFromZod(parsed.error),
    }
  }

  const imageEntry = formData.get("image")
  let image: { secureUrl: string; publicId: string } | null = null

  if (imageEntry instanceof File && imageEntry.size > 0) {
    const imageParsed = imageFileSchema.safeParse(imageEntry)
    if (!imageParsed.success) {
      return {
        status: "error",
        message: imageParsed.error.issues[0]?.message ?? "Invalid image.",
      }
    }
    image = await uploadImage(imageParsed.data, { folder: "portfolio/achievements" })
  }

  try {
    await prisma.achievement.update({
      where: { id },
      data: {
        ...parsed.data,
        ...(image ? { imageUrl: image.secureUrl, imageId: image.publicId } : {}),
      },
    })
  } catch {
    if (image) await deleteAsset(image.publicId, "image").catch(() => {})
    return { status: "error", message: "Failed to update achievement." }
  }

  if (image && existing.imageId) {
    await deleteAsset(existing.imageId, "image").catch(() => {})
  }

  revalidateAchievementPaths()
  return { status: "success", message: "Achievement updated." }
}

export async function deleteAchievement(
  id: string
): Promise<{ status: "success" | "error"; message?: string }> {
  await requireAdmin()

  const existing = await prisma.achievement.findUnique({ where: { id } })
  if (!existing) {
    return { status: "error", message: "Achievement not found." }
  }

  await prisma.achievement.delete({ where: { id } })

  if (existing.imageId) {
    await deleteAsset(existing.imageId, "image").catch(() => {})
  }

  revalidateAchievementPaths()
  return { status: "success" }
}
